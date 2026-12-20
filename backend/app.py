"""
Simple Python backend for AARNA website:
- Stores visitor contact messages in SQLite
- Provides token-authenticated admin API for the mail-like inbox
Uses only Python standard library (zero external dependencies required).
"""

import hashlib
import hmac
import json
import os
import secrets
import sqlite3
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "aarna_backend.db")
PORT = int(os.environ.get("PORT", "5000"))

DEFAULT_ADMIN_USER = os.environ.get("ADMIN_USER", "admin")
DEFAULT_ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "aarna2026")


def hash_password(password: str, salt: str | None = None) -> str:
    salt = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), salt.encode("utf-8"), 120_000
    ).hex()
    return f"{salt}${digest}"


def verify_password(password: str, stored: str) -> bool:
    try:
        salt, expected = stored.split("$", 1)
    except ValueError:
        return False
    actual = hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), salt.encode("utf-8"), 120_000
    ).hex()
    return hmac.compare_digest(actual, expected)


def get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_conn() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS admins (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS sessions (
                token TEXT PRIMARY KEY,
                admin_id INTEGER NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (admin_id) REFERENCES admins(id) ON DELETE CASCADE
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT NOT NULL DEFAULT 'Website Inquiry',
                message TEXT NOT NULL,
                source TEXT NOT NULL DEFAULT 'contact',
                is_read INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            )
            """
        )

        # Seed default admin if none exists
        row = conn.execute(
            "SELECT id FROM admins WHERE username = ?", (DEFAULT_ADMIN_USER,)
        ).fetchone()
        if not row:
            conn.execute(
                "INSERT INTO admins (username, password_hash, created_at) VALUES (?, ?, ?)",
                (
                    DEFAULT_ADMIN_USER,
                    hash_password(DEFAULT_ADMIN_PASSWORD),
                    datetime.now(timezone.utc).isoformat(),
                ),
            )
        conn.commit()


def get_authenticated_admin(headers) -> dict | None:
    auth = headers.get("Authorization", "")
    if not auth.startswith("Bearer "):
        return None
    token = auth[7:].strip()
    if not token:
        return None
    with get_conn() as conn:
        row = conn.execute(
            """
            SELECT a.id, a.username, s.token
            FROM sessions s
            JOIN admins a ON a.id = s.admin_id
            WHERE s.token = ?
            """,
            (token,),
        ).fetchone()
    return dict(row) if row else None


class ApiHandler(BaseHTTPRequestHandler):
    def _send_cors(self) -> None:
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header(
            "Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS"
        )
        self.send_header(
            "Access-Control-Allow-Headers", "Content-Type, Authorization"
        )

    def _send_json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self._send_cors()
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self) -> dict | None:
        length = int(self.headers.get("Content-Length", "0") or 0)
        if length <= 0:
            return {}
        try:
            raw = self.rfile.read(length).decode("utf-8")
            return json.loads(raw)
        except Exception:
            return None

    def log_message(self, format, *args):
        print(f"[{self.log_date_time_string()}] {format % args}")

    def do_OPTIONS(self):
        self.send_response(204)
        self._send_cors()
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path.rstrip("/")

        if path == "/api/health":
            return self._send_json(200, {"ok": True, "service": "aarna-backend"})

        if path == "/api/admin/stats":
            admin = get_authenticated_admin(self.headers)
            if not admin:
                return self._send_json(401, {"error": "Unauthorized"})
            with get_conn() as conn:
                total = conn.execute("SELECT COUNT(*) FROM messages").fetchone()[0]
                unread = conn.execute(
                    "SELECT COUNT(*) FROM messages WHERE is_read = 0"
                ).fetchone()[0]
                today_prefix = datetime.now(timezone.utc).date().isoformat()
                today = conn.execute(
                    "SELECT COUNT(*) FROM messages WHERE created_at LIKE ?",
                    (f"{today_prefix}%",),
                ).fetchone()[0]
            return self._send_json(
                200,
                {
                    "total_messages": total,
                    "unread_messages": unread,
                    "read_messages": total - unread,
                    "today_messages": today,
                },
            )

        if path == "/api/admin/messages":
            admin = get_authenticated_admin(self.headers)
            if not admin:
                return self._send_json(401, {"error": "Unauthorized"})

            qs = parse_qs(parsed.query)
            status_filter = (qs.get("filter", ["all"])[0] or "all").lower()
            query = (qs.get("q", [""])[0] or "").strip().lower()

            clauses = []
            params = []
            if status_filter == "unread":
                clauses.append("is_read = 0")
            elif status_filter == "read":
                clauses.append("is_read = 1")
            if query:
                clauses.append(
                    "(LOWER(name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(subject) LIKE ? OR LOWER(message) LIKE ?)"
                )
                like = f"%{query}%"
                params.extend([like, like, like, like])

            where = f"WHERE {' AND '.join(clauses)}" if clauses else ""
            with get_conn() as conn:
                rows = conn.execute(
                    f"""
                    SELECT id, name, email, subject, message, source, is_read, created_at
                    FROM messages
                    {where}
                    ORDER BY id DESC
                    """,
                    params,
                ).fetchall()
                total = conn.execute("SELECT COUNT(*) FROM messages").fetchone()[0]
                unread = conn.execute(
                    "SELECT COUNT(*) FROM messages WHERE is_read = 0"
                ).fetchone()[0]

            return self._send_json(
                200,
                {
                    "messages": [dict(r) for r in rows],
                    "stats": {"total": total, "unread": unread, "read": total - unread},
                },
            )

        if path == "/api/admin/me":
            admin = get_authenticated_admin(self.headers)
            if not admin:
                return self._send_json(401, {"error": "Unauthorized"})
            return self._send_json(200, {"username": admin["username"]})

        return self._send_json(404, {"error": "Not found"})

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path.rstrip("/")
        data = self._read_json()
        if data is None:
            return self._send_json(400, {"error": "Invalid JSON"})

        if path == "/api/contact":
            name = str(data.get("name", "")).strip()
            email = str(data.get("email", "")).strip()
            subject = str(data.get("subject", "Website Inquiry")).strip() or "Website Inquiry"
            message = str(data.get("message", "")).strip()
            source = str(data.get("source", "contact")).strip() or "contact"

            if not name or not email or not message:
                return self._send_json(
                    400, {"error": "Name, email, and message are required."}
                )

            created_at = datetime.now(timezone.utc).isoformat()
            with get_conn() as conn:
                cur = conn.execute(
                    """
                    INSERT INTO messages (name, email, subject, message, source, is_read, created_at)
                    VALUES (?, ?, ?, ?, ?, 0, ?)
                    """,
                    (name, email, subject, message, source, created_at),
                )
                msg_id = cur.lastrowid
                conn.commit()
            return self._send_json(
                201,
                {"ok": True, "id": msg_id, "message": "Message sent successfully."},
            )

        if path == "/api/admin/login":
            username = str(data.get("username", "")).strip()
            password = str(data.get("password", ""))
            if not username or not password:
                return self._send_json(
                    400, {"error": "Username and password are required."}
                )

            with get_conn() as conn:
                admin = conn.execute(
                    "SELECT id, username, password_hash FROM admins WHERE username = ?",
                    (username,),
                ).fetchone()
                if not admin or not verify_password(password, admin["password_hash"]):
                    return self._send_json(401, {"error": "Invalid credentials."})

                token = secrets.token_urlsafe(32)
                conn.execute(
                    "INSERT INTO sessions (token, admin_id, created_at) VALUES (?, ?, ?)",
                    (token, admin["id"], datetime.now(timezone.utc).isoformat()),
                )
                conn.commit()

            return self._send_json(
                200, {"ok": True, "token": token, "username": admin["username"]}
            )

        if path == "/api/admin/logout":
            admin = get_authenticated_admin(self.headers)
            if admin:
                with get_conn() as conn:
                    conn.execute(
                        "DELETE FROM sessions WHERE token = ?", (admin["token"],)
                    )
                    conn.commit()
            return self._send_json(200, {"ok": True})

        return self._send_json(404, {"error": "Not found"})

    def do_PATCH(self):
        parsed = urlparse(self.path)
        path = parsed.path.rstrip("/")
        if not path.startswith("/api/admin/messages/"):
            return self._send_json(404, {"error": "Not found"})

        admin = get_authenticated_admin(self.headers)
        if not admin:
            return self._send_json(401, {"error": "Unauthorized"})

        try:
            msg_id = int(path.rsplit("/", 1)[1])
        except ValueError:
            return self._send_json(400, {"error": "Invalid message ID"})

        data = self._read_json()
        if data is None:
            return self._send_json(400, {"error": "Invalid JSON"})

        is_read = 1 if data.get("is_read") else 0
        with get_conn() as conn:
            cur = conn.execute(
                "UPDATE messages SET is_read = ? WHERE id = ?", (is_read, msg_id)
            )
            conn.commit()
            if cur.rowcount == 0:
                return self._send_json(404, {"error": "Message not found"})
        return self._send_json(200, {"ok": True, "id": msg_id, "is_read": bool(is_read)})

    def do_DELETE(self):
        parsed = urlparse(self.path)
        path = parsed.path.rstrip("/")
        if not path.startswith("/api/admin/messages/"):
            return self._send_json(404, {"error": "Not found"})

        admin = get_authenticated_admin(self.headers)
        if not admin:
            return self._send_json(401, {"error": "Unauthorized"})

        try:
            msg_id = int(path.rsplit("/", 1)[1])
        except ValueError:
            return self._send_json(400, {"error": "Invalid message ID"})

        with get_conn() as conn:
            cur = conn.execute("DELETE FROM messages WHERE id = ?", (msg_id,))
            conn.commit()
            if cur.rowcount == 0:
                return self._send_json(404, {"error": "Message not found"})
        return self._send_json(200, {"ok": True, "id": msg_id})


def main():
    init_db()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), ApiHandler)
    print(f"AARNA backend running on http://localhost:{PORT}")
    print(f"Default admin username: {DEFAULT_ADMIN_USER}")
    print("Database:", DB_PATH)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down...")
        server.server_close()


if __name__ == "__main__":
    main()

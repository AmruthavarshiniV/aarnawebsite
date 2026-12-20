# AARNA Python Backend

Zero-dependency Python + SQLite backend powering the visitor contact form and hidden `/admin` inbox.

## Run locally

```bash
cd backend
python app.py
```

By default it listens on `http://localhost:5000`.

## Environment variables (optional)

- `PORT` — server port (default: `5000`)
- `ADMIN_USER` — admin username (default: `admin`)
- `ADMIN_PASSWORD` — admin password (default: `aarna2026`)

## Endpoints

- `GET /api/health` — health check
- `POST /api/contact` — submit a visitor message (`{ name, email, subject, message, source }`)
- `POST /api/admin/login` — log in and receive a bearer token
- `POST /api/admin/logout` — invalidate session token
- `GET /api/admin/me` — verify current session
- `GET /api/admin/stats` — inbox summary counts
- `GET /api/admin/messages?filter=all|unread|read&q=` — list/search messages
- `PATCH /api/admin/messages/<id>` — mark read/unread (`{ is_read: true|false }`)
- `DELETE /api/admin/messages/<id>` — delete message

import { useCallback, useEffect, useState } from 'react';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
const TOKEN_KEY = 'aarna_admin_token';

function formatDate(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    return d.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export default function AdminPage({ onExit }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [adminUser, setAdminUser] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [messages, setMessages] = useState([]);
  const [stats, setStats] = useState({ total: 0, unread: 0, read: 0 });
  const [todayCount, setTodayCount] = useState(0);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const authHeaders = useCallback(
    () => ({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const fetchInbox = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError('');
    try {
      const qs = new URLSearchParams({ filter, q: search.trim() });
      const [msgRes, statsRes] = await Promise.all([
        fetch(`${API_BASE}/api/admin/messages?${qs.toString()}`, { headers: authHeaders() }),
        fetch(`${API_BASE}/api/admin/stats`, { headers: authHeaders() }),
      ]);

      if (msgRes.status === 401 || statsRes.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
        setToken('');
        setAdminUser('');
        setAuthError('Session expired. Please sign in again.');
        return;
      }

      if (!msgRes.ok) throw new Error('Failed to load inbox messages.');
      const msgData = await msgRes.json();
      setMessages(msgData.messages || []);
      setStats(msgData.stats || { total: 0, unread: 0, read: 0 });

      if (statsRes.ok) {
        const sData = await statsRes.json();
        setTodayCount(sData.today_messages || 0);
      }
    } catch (err) {
      setError(err.message || 'Could not reach backend server.');
    } finally {
      setLoading(false);
    }
  }, [token, filter, search, authHeaders]);

  useEffect(() => {
    if (!token) return;
    fetch(`${API_BASE}/api/admin/me`, { headers: authHeaders() })
      .then((res) => {
        if (!res.ok) throw new Error('Invalid session');
        return res.json();
      })
      .then((data) => {
        setAdminUser(data.username || 'admin');
      })
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        setToken('');
        setAdminUser('');
      });
  }, [token, authHeaders]);

  useEffect(() => {
    if (!token) return undefined;
    const timer = window.setTimeout(() => {
      fetchInbox();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [token, fetchInbox]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Invalid credentials.');
        return;
      }
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setAdminUser(data.username || username.trim());
      setPassword('');
    } catch {
      setAuthError('Cannot connect to backend. Make sure backend/app.py is running.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      if (token) {
        await fetch(`${API_BASE}/api/admin/logout`, {
          method: 'POST',
          headers: authHeaders(),
        });
      }
    } catch {
      // ignore network error on logout
    }
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setAdminUser('');
    setMessages([]);
    setSelectedId(null);
  };

  const toggleRead = async (msg, nextRead) => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/messages/${msg.id}`, {
        method: 'PATCH',
        headers: authHeaders(),
        body: JSON.stringify({ is_read: nextRead }),
      });
      if (!res.ok) throw new Error('Update failed');
      fetchInbox();
    } catch {
      setError('Failed to update message status.');
    }
  };

  const deleteMessage = async (msgId) => {
    if (!window.confirm('Delete this message permanently?')) return;
    try {
      const res = await fetch(`${API_BASE}/api/admin/messages/${msgId}`, {
        method: 'DELETE',
        headers: authHeaders(),
      });
      if (!res.ok) throw new Error('Delete failed');
      if (selectedId === msgId) setSelectedId(null);
      fetchInbox();
    } catch {
      setError('Failed to delete message.');
    }
  };

  const selectedMessage = messages.find((m) => m.id === selectedId) || null;

  const openMessage = (msg) => {
    setSelectedId(msg.id);
    if (!msg.is_read) {
      toggleRead(msg, true);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-ink text-paper flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-[#161614] border border-white/10 p-7 sm:p-8 shadow-2xl">
          <div className="mb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ochre mb-2">
              Restricted Access
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              AARNA Admin<span className="text-vermilion">.</span>
            </h1>
            <p className="text-sm text-paper/60 mt-1">
              Sign in to access the website inbox and controls.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-paper/60 mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
                placeholder="admin"
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm text-paper placeholder:text-paper/30 focus:outline-none focus:border-vermilion"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-paper/60 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm text-paper placeholder:text-paper/30 focus:outline-none focus:border-vermilion"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-2.5 rounded-xl bg-vermilion text-white font-semibold text-sm hover:opacity-90 active:scale-[0.99] transition cursor-pointer disabled:opacity-60"
            >
              {authLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <button
            type="button"
            onClick={onExit}
            className="mt-5 w-full text-center text-xs text-paper/50 hover:text-paper transition cursor-pointer"
          >
            &larr; Return to website
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0E] text-paper">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-[#141412]/95 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-extrabold text-lg tracking-tight">
              AARNA<span className="text-vermilion">.</span> Admin
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-vermilion/20 text-vermilion border border-vermilion/30">
              {stats.unread} unread
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden md:inline text-xs text-paper/50">
              Signed in as <strong className="text-paper/80">{adminUser}</strong>
            </span>
            <button
              type="button"
              onClick={fetchInbox}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium cursor-pointer"
            >
              Refresh
            </button>
            <button
              type="button"
              onClick={onExit}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium cursor-pointer"
            >
              View Site
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg bg-vermilion/15 hover:bg-vermilion/25 border border-vermilion/30 text-vermilion text-xs font-semibold cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Quick Stats */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Messages', value: stats.total },
            { label: 'Unread', value: stats.unread, accent: true },
            { label: 'Read', value: stats.read },
            { label: 'Today', value: todayCount },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-xl bg-[#161614] border border-white/10 p-4"
            >
              <p className="text-[11px] uppercase tracking-[0.14em] text-paper/50 font-semibold">
                {card.label}
              </p>
              <p
                className={`text-2xl font-extrabold mt-1 ${
                  card.accent ? 'text-vermilion' : 'text-paper'
                }`}
              >
                {card.value}
              </p>
            </div>
          ))}
        </section>

        {error && (
          <div className="rounded-xl bg-red-500/10 border border-red-500/25 text-red-300 text-sm px-4 py-3">
            {error}
          </div>
        )}

        {/* Inbox Controls */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {['all', 'unread', 'read'].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition cursor-pointer ${
                  filter === f
                    ? 'bg-paper text-ink'
                    : 'bg-white/5 text-paper/70 hover:bg-white/10 border border-white/10'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sender, email, subject..."
            className="w-full sm:w-72 px-3.5 py-2 rounded-xl bg-[#161614] border border-white/10 text-xs text-paper placeholder:text-paper/35 focus:outline-none focus:border-vermilion"
          />
        </section>

        {/* Split-pane Mail Inbox */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[480px]">
          {/* Message List */}
          <div className="lg:col-span-5 rounded-2xl bg-[#161614] border border-white/10 overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-paper/70">
                Inbox
              </h2>
              <span className="text-[11px] text-paper/45">
                {loading ? 'Loading...' : `${messages.length} item${messages.length === 1 ? '' : 's'}`}
              </span>
            </div>

            <div className="divide-y divide-white/5 overflow-y-auto max-h-[560px]">
              {messages.length === 0 && !loading && (
                <div className="p-8 text-center text-sm text-paper/45">
                  No messages found.
                </div>
              )}
              {messages.map((msg) => {
                const active = msg.id === selectedId;
                return (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => openMessage(msg)}
                    className={`w-full text-left px-4 py-3.5 transition cursor-pointer ${
                      active
                        ? 'bg-vermilion/15 border-l-2 border-vermilion'
                        : 'hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm truncate ${
                          !msg.is_read ? 'font-bold text-paper' : 'font-medium text-paper/75'
                        }`}
                      >
                        {!msg.is_read && (
                          <span className="inline-block w-2 h-2 rounded-full bg-vermilion mr-2 align-middle" />
                        )}
                        {msg.name}
                      </span>
                      <span className="text-[10px] text-paper/40 shrink-0">
                        {formatDate(msg.created_at)}
                      </span>
                    </div>
                    <p className="text-xs text-paper/70 truncate mt-0.5">{msg.subject}</p>
                    <p className="text-[11px] text-paper/45 truncate mt-0.5">{msg.message}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Message Viewer */}
          <div className="lg:col-span-7 rounded-2xl bg-[#161614] border border-white/10 p-5 sm:p-6 flex flex-col">
            {!selectedMessage ? (
              <div className="flex-1 flex items-center justify-center text-center text-sm text-paper/40">
                Select a message from the inbox to read and reply.
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-paper">
                      {selectedMessage.subject}
                    </h3>
                    <p className="text-xs text-paper/60 mt-1">
                      From <strong className="text-paper">{selectedMessage.name}</strong> &lt;
                      <a
                        href={`mailto:${selectedMessage.email}`}
                        className="text-ochre hover:underline"
                      >
                        {selectedMessage.email}
                      </a>
                      &gt;
                    </p>
                    <p className="text-[11px] text-paper/40 mt-0.5">
                      {formatDate(selectedMessage.created_at)} &bull; Source: {selectedMessage.source}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                        `Re: ${selectedMessage.subject}`
                      )}`}
                      className="px-3 py-1.5 rounded-lg bg-vermilion text-white text-xs font-semibold hover:opacity-90"
                    >
                      Reply
                    </a>
                    <button
                      type="button"
                      onClick={() => toggleRead(selectedMessage, !selectedMessage.is_read)}
                      className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium cursor-pointer"
                    >
                      Mark {selectedMessage.is_read ? 'Unread' : 'Read'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMessage(selectedMessage.id)}
                      className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 text-red-300 text-xs font-medium cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div className="py-5 text-sm text-paper/85 leading-relaxed whitespace-pre-wrap flex-1">
                  {selectedMessage.message}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

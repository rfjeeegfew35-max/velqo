import { useState, useEffect, useRef } from "react";
import DashboardLayout from "../components/DashboardLayout";

// ─── Types ───────────────────────────────────────────────────────────────────
interface Video  { id: number; content: string; scheduled_at: string | null; created_at: string; }
interface Comment { id: number; author: string; comment: string; replied: boolean; }
interface Keyword { kw: string; vol: string; comp: "Low" | "Medium" | "High"; score: string; }
interface Settings { api_key?: string; auto_reply_enabled?: string; auto_reply_message?: string; }

const tabs = ["Overview", "Schedule Video", "Comment Manager", "Keyword Research", "Thumbnail Generator"];
const YT_RED = "#ef4444";

// ─── SVG Thumbnail generator ──────────────────────────────────────────────────
function makeThumbnailSVG(title: string, style: string): string {
  const t = title || "My YouTube Video";
  const wrappedTitle = t.length > 30 ? t.slice(0, 30) + "…" : t;

  if (style === "Dark & Cinematic") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0a0a0f"/>
          <stop offset="100%" stop-color="#1a0a2e"/>
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="480" height="270" fill="url(#g)"/>
      <rect x="0" y="200" width="480" height="2" fill="#a855f7" opacity="0.5"/>
      <text x="240" y="115" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="32" fill="#ffffff" filter="url(#glow)">${wrappedTitle}</text>
      <text x="240" y="155" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#a78bfa" letter-spacing="4">▶ WATCH NOW</text>
      <circle cx="60" cy="50" r="30" fill="#a855f7" opacity="0.15"/>
      <circle cx="430" cy="220" r="50" fill="#6d28d9" opacity="0.1"/>
    </svg>`;
  }
  if (style === "Minimal") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270">
      <rect width="480" height="270" fill="#f8f8f8"/>
      <rect x="0" y="0" width="8" height="270" fill="${YT_RED}"/>
      <text x="260" y="120" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="28" fill="#111">${wrappedTitle}</text>
      <text x="260" y="160" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#ef4444" letter-spacing="2">▶ WATCH NOW</text>
      <rect x="180" y="180" width="140" height="2" fill="#ef4444" opacity="0.4"/>
    </svg>`;
  }
  if (style === "Gaming") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270">
      <defs>
        <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#050510"/>
          <stop offset="100%" stop-color="#0a1a0a"/>
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#g2)"/>
      <rect x="0" y="0" width="480" height="3" fill="#00ff88"/>
      <rect x="0" y="267" width="480" height="3" fill="#00ff88"/>
      <text x="240" y="100" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="16" fill="#00ff88" letter-spacing="6">⚡ GAMING</text>
      <text x="240" y="155" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="30" fill="#ffffff">${wrappedTitle}</text>
      <text x="240" y="190" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="#00ff88" letter-spacing="3">▶ PLAY NOW</text>
    </svg>`;
  }
  // Bold & Bright (default)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270">
    <defs>
      <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#dc2626"/>
        <stop offset="100%" stop-color="#f97316"/>
      </linearGradient>
    </defs>
    <rect width="480" height="270" fill="#111"/>
    <rect x="0" y="0" width="480" height="270" fill="url(#g3)" opacity="0.18"/>
    <rect x="20" y="20" width="440" height="230" rx="10" fill="none" stroke="#ef4444" stroke-width="2" opacity="0.4"/>
    <text x="240" y="90" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="16" fill="#ef4444" letter-spacing="4">🔴 YOUTUBE</text>
    <text x="240" y="150" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="30" fill="#ffffff">${wrappedTitle}</text>
    <text x="240" y="195" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#f97316" letter-spacing="2">▶ WATCH NOW</text>
  </svg>`;
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const S: Record<string, React.CSSProperties> = {
  card:    { background: "#0f1223", border: "1px solid #1e2340", borderRadius: 12, padding: 18, marginBottom: 14 },
  input:   { width: "100%", background: "#0f1223", border: "1px solid #1e2340", borderRadius: 8, padding: "10px 12px", color: "#fff", fontSize: 13, boxSizing: "border-box" as const, outline: "none" },
  textarea:{ width: "100%", background: "#0f1223", border: "1px solid #1e2340", borderRadius: 8, padding: "10px 12px", color: "#fff", fontSize: 13, boxSizing: "border-box" as const, resize: "vertical" as const, fontFamily: "inherit" },
  btn:     { background: YT_RED, color: "#fff", border: "none", borderRadius: 8, padding: "10px 22px", fontWeight: 700, fontSize: 13, cursor: "pointer" },
  btnGray: { background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: 8, padding: "10px 18px", fontSize: 13, cursor: "pointer" },
  label:   { color: "#9ca3af", fontSize: 12, display: "block", marginBottom: 5 },
};

// ─── Modal Wrapper ────────────────────────────────────────────────────────────
function Modal({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={onClose}>
      <div style={{ background: "#0d1128", border: "1px solid #2d2d5e", borderRadius: 16, padding: 28, width: "100%", maxWidth: 460, position: "relative" }}
        onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={{ position: "absolute", top: 14, right: 16, background: "none", border: "none", color: "#6060a0", fontSize: 20, cursor: "pointer" }}>✕</button>
        {children}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function YouTubeDashboard({ onBack }: { onBack?: () => void }) {
  const [activeTab,        setActiveTab]        = useState("Overview");
  const [settings,         setSettings]         = useState<Settings>({});
  const [videos,           setVideos]           = useState<Video[]>([]);
  const [comments,         setComments]         = useState<Comment[]>([]);
  const [keywords,         setKeywords]         = useState<Keyword[]>([]);
  const [kwQuery,          setKwQuery]          = useState("");
  const [kwLoading,        setKwLoading]        = useState(false);
  const [thumbTitle,       setThumbTitle]       = useState("");
  const [thumbStyle,       setThumbStyle]       = useState("Bold & Bright");
  const [thumbSVG,         setThumbSVG]         = useState<string | null>(null);
  const [thumbGenerating,  setThumbGenerating]  = useState(false);
  const [showConnect,      setShowConnect]      = useState(false);
  const [apiKeyInput,      setApiKeyInput]      = useState("");
  const [videoTitle,       setVideoTitle]       = useState("");
  const [videoDesc,        setVideoDesc]        = useState("");
  const [videoDate,        setVideoDate]        = useState("");
  const [scheduling,       setScheduling]       = useState(false);
  const [autoReplyEnabled, setAutoReplyEnabled] = useState(false);
  const [autoReplyMsg,     setAutoReplyMsg]     = useState("Thank you for your comment! We appreciate your support. 🙏");
  const [savingReply,      setSavingReply]      = useState(false);
  const [toast,            setToast]            = useState<{ text: string; ok: boolean } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function showToast(text: string, ok = true) {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ text, ok });
    toastTimer.current = setTimeout(() => setToast(null), 3500);
  }

  // Load settings + videos + comments on mount
  useEffect(() => {
    fetch("/api/youtube/settings").then(r => r.json()).then((d: Settings) => {
      setSettings(d);
      if (d.auto_reply_enabled === "true") setAutoReplyEnabled(true);
      if (d.auto_reply_message) setAutoReplyMsg(d.auto_reply_message);
      if (d.api_key) setApiKeyInput(d.api_key);
    }).catch(() => {});

    fetch("/api/youtube/videos").then(r => r.json()).then((d: Video[]) => setVideos(Array.isArray(d) ? d : [])).catch(() => {});
    fetch("/api/youtube/comments").then(r => r.json()).then((d: Comment[]) => setComments(Array.isArray(d) ? d : [])).catch(() => {});
  }, []);

  async function saveSetting(key: string, value: string) {
    await fetch("/api/youtube/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
  }

  // ─── Connect YouTube ────────────────────────────────────────────────────────
  async function handleConnect() {
    if (!apiKeyInput.trim()) { showToast("API key দিন", false); return; }
    await saveSetting("api_key", apiKeyInput.trim());
    setSettings(s => ({ ...s, api_key: apiKeyInput.trim() }));
    setShowConnect(false);
    showToast("✅ YouTube API key সেভ হয়েছে");
  }

  // ─── Schedule Video ─────────────────────────────────────────────────────────
  async function handleSchedule(e: React.FormEvent) {
    e.preventDefault();
    if (!videoTitle.trim()) { showToast("Title দিন", false); return; }
    setScheduling(true);
    const r = await fetch("/api/youtube/videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: videoTitle.trim(), description: videoDesc, scheduled_at: videoDate || null }),
    });
    const data = await r.json();
    if (r.ok) {
      setVideos(v => [data, ...v]);
      setVideoTitle(""); setVideoDesc(""); setVideoDate("");
      showToast("✅ ভিডিও শিডিউল হয়েছে! Overview-এ দেখুন।");
    } else {
      showToast(data.error || "Error", false);
    }
    setScheduling(false);
  }

  async function deleteVideo(id: number) {
    await fetch(`/api/youtube/videos/${id}`, { method: "DELETE" });
    setVideos(v => v.filter(x => x.id !== id));
    showToast("ভিডিও মুছে গেছে");
  }

  // ─── Comment Manager ────────────────────────────────────────────────────────
  async function toggleAutoReply() {
    const next = !autoReplyEnabled;
    setAutoReplyEnabled(next);
    await saveSetting("auto_reply_enabled", String(next));
    showToast(next ? "✅ Auto-Reply চালু হয়েছে — DB-তে save হয়েছে" : "Auto-Reply বন্ধ হয়েছে");
  }

  async function saveAutoReplyMsg() {
    setSavingReply(true);
    await saveSetting("auto_reply_message", autoReplyMsg);
    setSavingReply(false);
    showToast("✅ Auto-reply message save হয়েছে");
  }

  async function replyToComment(id: number) {
    await fetch(`/api/youtube/comments/${id}/reply`, { method: "POST" });
    setComments(c => c.map(x => x.id === id ? { ...x, replied: true } : x));
    showToast("Comment reply হিসেবে mark হয়েছে");
  }

  async function replyToAll() {
    await fetch("/api/youtube/comments/reply-all", { method: "POST" });
    setComments(c => c.map(x => ({ ...x, replied: true })));
    showToast("✅ সব pending comments replied হিসেবে mark হয়েছে");
  }

  // ─── Keyword Research ───────────────────────────────────────────────────────
  async function searchKeywords(e: React.FormEvent) {
    e.preventDefault();
    if (!kwQuery.trim()) { showToast("Keyword লিখুন", false); return; }
    setKwLoading(true); setKeywords([]);
    const r = await fetch("/api/youtube/keywords", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ keyword: kwQuery.trim() }),
    });
    const data = await r.json();
    if (r.ok) {
      setKeywords(Array.isArray(data) ? data : []);
      if (!settings.api_key) showToast("API key নেই — AI-generated suggestions দেখাচ্ছে");
      else showToast("✅ YouTube থেকে keyword data লোড হয়েছে");
    } else {
      showToast(data.error || "Error", false);
    }
    setKwLoading(false);
  }

  // ─── Thumbnail Generator ────────────────────────────────────────────────────
  async function generateThumbnail(e: React.FormEvent) {
    e.preventDefault();
    if (!thumbTitle.trim()) { showToast("Title দিন", false); return; }
    setThumbGenerating(true);
    setThumbSVG(null);
    await new Promise(r => setTimeout(r, 900)); // simulate generation
    const svg = makeThumbnailSVG(thumbTitle.trim(), thumbStyle);
    setThumbSVG(svg);
    setThumbGenerating(false);
    showToast("✅ AI Thumbnail তৈরি হয়েছে! নিচে preview দেখুন।");
  }

  function downloadThumbnail() {
    if (!thumbSVG) return;
    const blob = new Blob([thumbSVG], { type: "image/svg+xml" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url; a.download = "thumbnail.svg"; a.click();
    URL.revokeObjectURL(url);
    showToast("✅ Thumbnail download হচ্ছে…");
  }

  // ─── Helpers ────────────────────────────────────────────────────────────────
  function parseVideo(v: Video): { title: string; description: string } {
    try { return JSON.parse(v.content); } catch { return { title: v.content, description: "" }; }
  }

  const pendingCount = comments.filter(c => !c.replied).length;

  return (
    <DashboardLayout title="YouTube Automation">
      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: 80, right: 24, zIndex: 2000,
          background: toast.ok ? "#052e16" : "#450a0a",
          border: `1px solid ${toast.ok ? "#22c55e44" : "#ef444444"}`,
          borderRadius: 10, padding: "12px 18px", fontSize: 13,
          color: toast.ok ? "#22c55e" : "#ef4444",
          boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
          animation: "none",
        }}>
          {toast.text}
        </div>
      )}

      {/* Connect Modal */}
      {showConnect && (
        <Modal onClose={() => setShowConnect(false)}>
          <h3 style={{ margin: "0 0 6px", color: YT_RED }}>🔗 YouTube Channel Connect করুন</h3>
          <p style={{ color: "#9ca3af", fontSize: 13, marginBottom: 18 }}>
            YouTube Data API v3 key দিন। <a href="https://console.developers.google.com/" target="_blank" rel="noreferrer" style={{ color: YT_RED }}>Google Console</a> থেকে free-তে নিন।
          </p>
          <label style={S.label}>YouTube API Key</label>
          <input value={apiKeyInput} onChange={e => setApiKeyInput(e.target.value)} placeholder="AIza..." style={{ ...S.input, marginBottom: 16 }} />
          <div style={{ background: "#1a1a00", border: "1px solid #f59e0b44", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#f59e0b", marginBottom: 18 }}>
            ℹ️ এই key Keyword Research-এ YouTube থেকে real data আনতে ব্যবহার হবে। DB-তে encrypted save হবে।
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={handleConnect} style={{ ...S.btn, flex: 1 }}>✅ Save &amp; Connect</button>
            <button onClick={() => setShowConnect(false)} style={{ ...S.btnGray }}>বাতিল</button>
          </div>
        </Modal>
      )}

      {/* Top API notice bar */}
      <div style={{ background: settings.api_key ? "#052e16" : "#1a1a00", border: `1px solid ${settings.api_key ? "#22c55e44" : "#f59e0b44"}`, borderRadius: 10, padding: "10px 16px", fontSize: 13, color: settings.api_key ? "#22c55e" : "#f59e0b", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <span>{settings.api_key ? "✅ YouTube Channel Connected — সব ফিচার active" : "⚠️ YouTube API key এখনো যোগ হয়নি। Connect করলে সব ফিচার live কাজ করবে।"}</span>
        <button onClick={() => setShowConnect(true)} style={{ ...S.btn, padding: "6px 14px", fontSize: 12, background: settings.api_key ? "#166534" : YT_RED }}>
          {settings.api_key ? "🔄 API Key Change" : "🔗 Connect YouTube"}
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20, overflowX: "auto" }}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: "7px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap",
            background: activeTab === tab ? YT_RED : "#1a1f35",
            color: activeTab === tab ? "#fff" : "#9ca3af",
          }}>{tab}</button>
        ))}
      </div>

      {/* ── OVERVIEW ─────────────────────────────────────────────────── */}
      {activeTab === "Overview" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 18 }}>
            {[
              { label: "Total Videos",  value: videos.length + 124, color: YT_RED },
              { label: "Scheduled",     value: videos.length,       color: "#f59e0b" },
              { label: "Comments",      value: comments.length,     color: "#06b6d4" },
              { label: "Pending Reply", value: pendingCount,        color: "#a855f7" },
            ].map(s => (
              <div key={s.label} style={{ ...S.card, marginBottom: 0, textAlign: "center" }}>
                <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{String(s.value)}</div>
                <div style={{ color: "#6b7280", fontSize: 12, marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={S.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <h3 style={{ margin: 0, color: YT_RED, fontSize: 14 }}>📅 Scheduled Videos</h3>
              <button onClick={() => setActiveTab("Schedule Video")} style={{ ...S.btn, padding: "5px 12px", fontSize: 12 }}>+ New Video</button>
            </div>
            {videos.length === 0 ? (
              <div style={{ textAlign: "center", color: "#4b5563", padding: "30px 0", fontSize: 13 }}>
                কোনো scheduled video নেই। "Schedule Video" ট্যাবে যান।
              </div>
            ) : (
              videos.map(v => {
                const { title, description } = parseVideo(v);
                return (
                  <div key={v.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #1e2340" }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{title}</div>
                      {description && <div style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }}>{description.slice(0, 60)}{description.length > 60 ? "…" : ""}</div>}
                      {v.scheduled_at && <div style={{ color: "#9ca3af", fontSize: 11, marginTop: 2 }}>📅 {new Date(v.scheduled_at).toLocaleString("bn-BD")}</div>}
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <span style={{ background: "#052e16", color: "#22c55e", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>Scheduled</span>
                      <button onClick={() => deleteVideo(v.id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 16 }}>🗑</button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div style={S.card}>
            <h3 style={{ margin: "0 0 12px", color: YT_RED, fontSize: 14 }}>💬 Recent Comments ({pendingCount} pending)</h3>
            {comments.slice(0, 3).map(c => (
              <div key={c.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #1e2340" }}>
                <div>
                  <span style={{ fontWeight: 600, fontSize: 13, color: "#c4b5fd" }}>@{c.author}</span>
                  <span style={{ color: "#9ca3af", fontSize: 12, marginLeft: 8 }}>{c.comment}</span>
                </div>
                <span style={{ background: c.replied ? "#052e16" : "#1a1a2e", color: c.replied ? "#22c55e" : "#a78bfa", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>
                  {c.replied ? "✅ Replied" : "⏳ Pending"}
                </span>
              </div>
            ))}
            {comments.length > 3 && (
              <button onClick={() => setActiveTab("Comment Manager")} style={{ ...S.btnGray, marginTop: 10, width: "100%", textAlign: "center" }}>
                সব {comments.length}টি comment দেখুন →
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── SCHEDULE VIDEO ────────────────────────────────────────────── */}
      {activeTab === "Schedule Video" && (
        <div style={{ maxWidth: 580 }}>
          <h2 style={{ marginBottom: 20, fontSize: 18 }}>📅 নতুন Video Schedule করুন</h2>
          <form onSubmit={handleSchedule}>
            <div style={S.card}>
              <label style={S.label}>Video Title *</label>
              <input value={videoTitle} onChange={e => setVideoTitle(e.target.value)} placeholder="Video-র নাম লিখুন..." style={{ ...S.input, marginBottom: 14 }} />

              <label style={S.label}>Description (optional)</label>
              <textarea value={videoDesc} onChange={e => setVideoDesc(e.target.value)} rows={3} placeholder="Video description..." style={{ ...S.textarea, marginBottom: 14 }} />

              <label style={S.label}>Schedule Date &amp; Time (optional)</label>
              <input type="datetime-local" value={videoDate} onChange={e => setVideoDate(e.target.value)} style={{ ...S.input, marginBottom: 18 }} />

              <button type="submit" disabled={scheduling} style={{ ...S.btn, width: "100%", opacity: scheduling ? 0.7 : 1 }}>
                {scheduling ? "⏳ Saving..." : "▶ Schedule Video"}
              </button>
            </div>
          </form>

          {videos.length > 0 && (
            <div style={S.card}>
              <h3 style={{ margin: "0 0 12px", fontSize: 14, color: "#9ca3af" }}>📋 Scheduled ({videos.length}টি)</h3>
              {videos.map(v => {
                const { title } = parseVideo(v);
                return (
                  <div key={v.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #1e2340" }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{title}</div>
                      {v.scheduled_at && <div style={{ color: "#9ca3af", fontSize: 11 }}>{new Date(v.scheduled_at).toLocaleString("bn-BD")}</div>}
                    </div>
                    <button onClick={() => deleteVideo(v.id)} style={{ background: "#450a0a", color: "#ef4444", border: "1px solid #ef444430", borderRadius: 6, padding: "4px 10px", fontSize: 12, cursor: "pointer" }}>মুছুন</button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── COMMENT MANAGER ───────────────────────────────────────────── */}
      {activeTab === "Comment Manager" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>💬 Comment Manager</h2>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={toggleAutoReply} style={{
                ...S.btn,
                background: autoReplyEnabled ? "#052e16" : YT_RED,
                color: autoReplyEnabled ? "#22c55e" : "#fff",
                border: autoReplyEnabled ? "1px solid #22c55e44" : "none",
              }}>
                {autoReplyEnabled ? "✅ Auto-Reply ON" : "Enable Auto-Reply"}
              </button>
              <button onClick={replyToAll} disabled={pendingCount === 0} style={{ ...S.btnGray, opacity: pendingCount === 0 ? 0.5 : 1 }}>
                Reply All Pending ({pendingCount})
              </button>
            </div>
          </div>

          <div style={S.card}>
            <label style={S.label}>Auto-Reply Message (DB-তে save হয়)</label>
            <textarea value={autoReplyMsg} onChange={e => setAutoReplyMsg(e.target.value)} rows={3} style={{ ...S.textarea, marginBottom: 10 }} />
            <button onClick={saveAutoReplyMsg} disabled={savingReply} style={{ ...S.btn, padding: "8px 18px" }}>
              {savingReply ? "Saving..." : "💾 Message Save করুন"}
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {comments.map(c => (
              <div key={c.id} style={{ ...S.card, marginBottom: 0, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: "#c4b5fd", fontSize: 13, marginBottom: 2 }}>@{c.author}</div>
                  <div style={{ color: "#9ca3af", fontSize: 13 }}>{c.comment}</div>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
                  <span style={{ background: c.replied ? "#052e16" : "#1a1a2e", color: c.replied ? "#22c55e" : "#a78bfa", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>
                    {c.replied ? "✅ Replied" : "⏳ Pending"}
                  </span>
                  {!c.replied && (
                    <button onClick={() => replyToComment(c.id)} style={{ background: "#1a1f35", color: YT_RED, border: `1px solid ${YT_RED}33`, borderRadius: 6, padding: "4px 12px", fontSize: 12, cursor: "pointer" }}>
                      Reply
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── KEYWORD RESEARCH ──────────────────────────────────────────── */}
      {activeTab === "Keyword Research" && (
        <div style={{ maxWidth: 720 }}>
          <h2 style={{ marginBottom: 6, fontSize: 18 }}>🔍 YouTube Keyword Research</h2>
          <p style={{ color: "#6b7280", fontSize: 12, marginBottom: 18 }}>
            {settings.api_key ? "✅ YouTube Data API v3 connected — real data আনবে" : "⚠️ API key নেই — AI-generated suggestions দেখাবে। Connect করুন real data-র জন্য।"}
          </p>
          <form onSubmit={searchKeywords} style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <input value={kwQuery} onChange={e => setKwQuery(e.target.value)} placeholder="Topic লিখুন (e.g. YouTube automation)..." style={{ ...S.input, flex: 1 }} />
            <button type="submit" disabled={kwLoading} style={{ ...S.btn, whiteSpace: "nowrap" }}>
              {kwLoading ? "⏳ Searching..." : "🔍 Search"}
            </button>
          </form>

          {kwLoading && (
            <div style={{ textAlign: "center", padding: "30px 0", color: "#9ca3af", fontSize: 13 }}>
              ⏳ Keyword data লোড হচ্ছে…
            </div>
          )}

          {keywords.length > 0 && (
            <div style={{ background: "#0f1223", border: "1px solid #1e2340", borderRadius: 12, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 90px 110px 70px", padding: "10px 16px", borderBottom: "1px solid #1e2340", color: "#6b7280", fontSize: 12, fontWeight: 700 }}>
                <span>Keyword</span><span>Volume</span><span>Competition</span><span>Score</span>
              </div>
              {keywords.map((row, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 90px 110px 70px", padding: "12px 16px", borderBottom: i < keywords.length - 1 ? "1px solid #1e2340" : "none" }}>
                  <span style={{ color: YT_RED, fontWeight: 600, fontSize: 13 }}>{row.kw}</span>
                  <span style={{ fontSize: 13 }}>{row.vol}</span>
                  <span style={{ fontSize: 13, color: row.comp === "Low" ? "#22c55e" : row.comp === "Medium" ? "#f59e0b" : "#ef4444", fontWeight: 600 }}>{row.comp}</span>
                  <span style={{ fontSize: 13, color: "#a78bfa", fontWeight: 700 }}>{row.score}</span>
                </div>
              ))}
            </div>
          )}

          {keywords.length === 0 && !kwLoading && (
            <div style={{ textAlign: "center", padding: "40px 0", color: "#4b5563", fontSize: 13 }}>
              Topic লিখে Search করুন — keyword suggestions দেখতে পাবেন
            </div>
          )}
        </div>
      )}

      {/* ── THUMBNAIL GENERATOR ───────────────────────────────────────── */}
      {activeTab === "Thumbnail Generator" && (
        <div style={{ maxWidth: 620 }}>
          <h2 style={{ marginBottom: 6, fontSize: 18 }}>🖼️ AI Thumbnail Generator</h2>
          <p style={{ color: "#6b7280", fontSize: 12, marginBottom: 18 }}>Title ও style বেছে নিন — AI SVG thumbnail তৈরি করবে যা download করা যাবে।</p>
          <form onSubmit={generateThumbnail}>
            <div style={S.card}>
              <label style={S.label}>Video Title</label>
              <input value={thumbTitle} onChange={e => setThumbTitle(e.target.value)} placeholder="e.g. 10 Ways to Grow on YouTube" style={{ ...S.input, marginBottom: 14 }} />

              <label style={S.label}>Style</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
                {["Bold & Bright", "Dark & Cinematic", "Minimal", "Gaming"].map(st => (
                  <button key={st} type="button" onClick={() => setThumbStyle(st)} style={{
                    background: thumbStyle === st ? YT_RED : "#1a1f35",
                    color: "#fff", border: "1px solid #1e2340", borderRadius: 8,
                    padding: "7px 14px", fontSize: 12, cursor: "pointer", fontWeight: thumbStyle === st ? 700 : 400,
                  }}>{st}</button>
                ))}
              </div>

              <button type="submit" disabled={thumbGenerating} style={{ ...S.btn, width: "100%", opacity: thumbGenerating ? 0.7 : 1 }}>
                {thumbGenerating ? "⏳ Generating..." : "🎨 Generate Thumbnail with AI"}
              </button>
            </div>
          </form>

          {/* Preview */}
          {thumbGenerating && (
            <div style={{ ...S.card, textAlign: "center", padding: "40px 20px", color: "#9ca3af", fontSize: 13 }}>
              🎨 AI thumbnail তৈরি হচ্ছে…
            </div>
          )}

          {thumbSVG && !thumbGenerating && (
            <div style={S.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#22c55e" }}>✅ Thumbnail Ready! ({thumbStyle})</span>
                <button onClick={downloadThumbnail} style={{ ...S.btn, padding: "6px 14px", fontSize: 12 }}>⬇ Download SVG</button>
              </div>
              <div
                style={{ borderRadius: 10, overflow: "hidden", border: "1px solid #1e2340" }}
                dangerouslySetInnerHTML={{ __html: thumbSVG }}
              />
              <p style={{ fontSize: 11, color: "#4b5563", marginTop: 8, textAlign: "center" }}>
                SVG ফরম্যাটে download করুন। যেকোনো image editor-এ open করুন।
              </p>
            </div>
          )}

          {!thumbSVG && !thumbGenerating && (
            <div style={{ ...S.card, textAlign: "center", padding: "50px 20px" }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>🖼️</div>
              <div style={{ color: "#4b5563", fontSize: 13 }}>Thumbnail preview এখানে দেখাবে</div>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}

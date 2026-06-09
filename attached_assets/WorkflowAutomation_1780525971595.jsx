import { useState } from "react";

const IC = {
  whatsapp: "https://cdn-icons-png.flaticon.com/512/733/733585.png",
  facebook: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
  instagram: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png",
  telegram: "https://cdn-icons-png.flaticon.com/512/2111/2111646.png",
  email: "https://cdn-icons-png.flaticon.com/512/732/732200.png",
  sms: "https://cdn-icons-png.flaticon.com/512/724/724664.png",
  bkash: "https://cdn-icons-png.flaticon.com/512/9185/9185722.png",
  nagad: "https://cdn-icons-png.flaticon.com/512/9185/9185722.png",
  sheets: "https://cdn-icons-png.flaticon.com/512/2965/2965327.png",
  zapier: "https://cdn-icons-png.flaticon.com/512/5968/5968534.png",
  order: "https://cdn-icons-png.flaticon.com/512/1170/1170678.png",
  invoice: "https://cdn-icons-png.flaticon.com/512/1435/1435715.png",
  chatbot: "https://cdn-icons-png.flaticon.com/512/4712/4712109.png",
  lead: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  product: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
  check: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
  trash: "https://cdn-icons-png.flaticon.com/512/3096/3096673.png",
  lightning: "https://cdn-icons-png.flaticon.com/512/785/785116.png",
  clock: "https://cdn-icons-png.flaticon.com/512/2088/2088617.png",
  back: "https://cdn-icons-png.flaticon.com/512/130/130882.png",
  error: "https://cdn-icons-png.flaticon.com/512/1828/1828843.png",
  tiktok: "https://cdn-icons-png.flaticon.com/512/3116/3116491.png",
  youtube: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
  banner: "https://cdn-icons-png.flaticon.com/512/3771/3771418.png",
  voice: "https://cdn-icons-png.flaticon.com/512/4090/4090458.png",
  auditor: "https://cdn-icons-png.flaticon.com/512/2920/2920277.png",
};

const PLATFORMS = [
  { id: "whatsapp", name: "WhatsApp", cat: "Social Media", color: "#25D366", bg: "#dcfce7", icon: IC.whatsapp, desc: "Auto reply, keyword triggers", fields: [{ key: "apiKey", label: "API Key", ph: "whatsapp_api_key..." }, { key: "phoneId", label: "Phone Number ID", ph: "1234567890" }] },
  { id: "facebook", name: "Facebook", cat: "Social Media", color: "#1877F2", bg: "#dbeafe", icon: IC.facebook, desc: "Auto comment reply, Messenger", fields: [{ key: "pageToken", label: "Page Access Token", ph: "EAABwz..." }, { key: "pageId", label: "Page ID", ph: "1234567890" }] },
  { id: "instagram", name: "Instagram", cat: "Social Media", color: "#E1306C", bg: "#fce7f3", icon: IC.instagram, desc: "DM auto-reply, story reply", fields: [{ key: "accessToken", label: "Access Token", ph: "IGQVJx..." }, { key: "businessId", label: "Business ID", ph: "1234567890" }] },
  { id: "telegram", name: "Telegram", cat: "Social Media", color: "#0088CC", bg: "#e0f2fe", icon: IC.telegram, desc: "Bot, auto reply, broadcast", fields: [{ key: "botToken", label: "Bot Token", ph: "1234567890:AAF..." }, { key: "chatId", label: "Chat ID", ph: "-1001234567890" }] },
  { id: "tiktok", name: "TikTok", cat: "Social Media", color: "#010101", bg: "#f1f5f9", icon: IC.tiktok, desc: "Auto post, hashtag suggestions", fields: [{ key: "apiKey", label: "API Key", ph: "tiktok_api_key..." }] },
  { id: "youtube", name: "YouTube", cat: "Social Media", color: "#FF0000", bg: "#fee2e2", icon: IC.youtube, desc: "Auto schedule, comment reply", fields: [{ key: "apiKey", label: "API Key", ph: "youtube_api_key..." }] },
  { id: "bkash", name: "bKash", cat: "Payment", color: "#E2136E", bg: "#fce7f3", icon: IC.bkash, desc: "Merchant payment API", fields: [{ key: "username", label: "Username", ph: "merchant@bkash" }, { key: "appKey", label: "App Key", ph: "app_key..." }, { key: "appSecret", label: "App Secret", ph: "app_secret..." }] },
  { id: "nagad", name: "Nagad", cat: "Payment", color: "#F26522", bg: "#ffedd5", icon: IC.nagad, desc: "Merchant API", fields: [{ key: "merchantId", label: "Merchant ID", ph: "680X..." }, { key: "merchantKey", label: "Merchant Key", ph: "merchant_key..." }] },
  { id: "email", name: "Email / SMTP", cat: "Communication", color: "#EA4335", bg: "#fee2e2", icon: IC.email, desc: "Gmail / SMTP campaigns", fields: [{ key: "email", label: "Email", ph: "you@gmail.com" }, { key: "appPassword", label: "App Password", ph: "xxxx xxxx xxxx" }] },
  { id: "sms", name: "SMS", cat: "Communication", color: "#7C3AED", bg: "#ede9fe", icon: IC.sms, desc: "SSL Wireless SMS", fields: [{ key: "apiToken", label: "SSL Token", ph: "ssl_token..." }, { key: "sid", label: "Sender ID", ph: "YourBrand" }] },
  { id: "sheets", name: "Google Sheets", cat: "Productivity", color: "#34A853", bg: "#dcfce7", icon: IC.sheets, desc: "Auto data entry & tracking", fields: [{ key: "sheetId", label: "Spreadsheet ID", ph: "1BxiMVs0XRA..." }] },
  { id: "zapier", name: "Zapier", cat: "Productivity", color: "#FF4A00", bg: "#ffedd5", icon: IC.zapier, desc: "Connect 5000+ apps", fields: [{ key: "webhookUrl", label: "Webhook URL", ph: "https://hooks.zapier.com/..." }] },
];

const TRIGGERS = [
  { id: "bkash_pay", label: "bKash Payment Received", icon: IC.bkash, color: "#E2136E" },
  { id: "nagad_pay", label: "Nagad Payment Received", icon: IC.nagad, color: "#F26522" },
  { id: "fb_message", label: "Facebook Message", icon: IC.facebook, color: "#1877F2" },
  { id: "fb_comment", label: "Facebook Comment", icon: IC.facebook, color: "#1877F2" },
  { id: "ig_dm", label: "Instagram DM", icon: IC.instagram, color: "#E1306C" },
  { id: "ig_comment", label: "Instagram Comment", icon: IC.instagram, color: "#E1306C" },
  { id: "wa_message", label: "WhatsApp Message", icon: IC.whatsapp, color: "#25D366" },
  { id: "new_order", label: "New Order Created", icon: IC.order, color: "#6366F1" },
  { id: "lead_added", label: "New Lead Added", icon: IC.lead, color: "#0EA5E9" },
  { id: "schedule", label: "Scheduled Time", icon: IC.clock, color: "#8B5CF6" },
];

const ACTIONS = [
  { id: "send_wa", label: "Send WhatsApp Message", icon: IC.whatsapp, color: "#25D366" },
  { id: "fb_reply", label: "Facebook Auto Reply", icon: IC.facebook, color: "#1877F2" },
  { id: "ig_reply", label: "Instagram Auto Reply", icon: IC.instagram, color: "#E1306C" },
  { id: "tg_notify", label: "Telegram Notification", icon: IC.telegram, color: "#0088CC" },
  { id: "send_sms", label: "Send SMS", icon: IC.sms, color: "#7C3AED" },
  { id: "create_order", label: "Create Order", icon: IC.order, color: "#6366F1" },
  { id: "create_invoice", label: "Generate Invoice", icon: IC.invoice, color: "#F59E0B" },
  { id: "save_lead", label: "Save Lead", icon: IC.lead, color: "#0EA5E9" },
  { id: "sheets_entry", label: "Add to Google Sheets", icon: IC.sheets, color: "#34A853" },
  { id: "ai_recommend", label: "AI Product Recommend", icon: IC.product, color: "#8B5CF6" },
  { id: "chatbot_reply", label: "AI Chatbot Reply", icon: IC.chatbot, color: "#EC4899" },
  { id: "zapier_hook", label: "Send to Zapier", icon: IC.zapier, color: "#FF4A00" },
];

const TEMPLATES = [
  {
    id: "t1", name: "bKash Payment → সব Channel Confirm", icon: IC.bkash, color: "#E2136E",
    desc: "Payment আসলে WhatsApp, Facebook, Instagram, Telegram সব জায়গায় confirm + Order + Invoice auto create",
    trigger: "bkash_pay", actions: ["send_wa", "fb_reply", "ig_reply", "tg_notify", "create_order", "create_invoice", "save_lead", "sheets_entry"],
  },
  {
    id: "t2", name: "Nagad Payment → সব Channel Confirm", icon: IC.nagad, color: "#F26522",
    desc: "Nagad payment আসলে সব channel-এ auto confirm + order create",
    trigger: "nagad_pay", actions: ["send_wa", "fb_reply", "ig_reply", "tg_notify", "create_order", "create_invoice", "save_lead"],
  },
  {
    id: "t3", name: "Facebook Message → Auto Handle", icon: IC.facebook, color: "#1877F2",
    desc: "Facebook-এ message আসলে AI chatbot reply + lead save + admin notification",
    trigger: "fb_message", actions: ["fb_reply", "chatbot_reply", "save_lead", "tg_notify"],
  },
  {
    id: "t4", name: "Instagram DM → Auto Handle", icon: IC.instagram, color: "#E1306C",
    desc: "Instagram DM আসলে auto reply + lead save + Telegram alert",
    trigger: "ig_dm", actions: ["ig_reply", "chatbot_reply", "save_lead", "tg_notify"],
  },
  {
    id: "t5", name: "WhatsApp Message → Auto Reply", icon: IC.whatsapp, color: "#25D366",
    desc: "WhatsApp message আসলে AI auto reply + lead save",
    trigger: "wa_message", actions: ["send_wa", "chatbot_reply", "save_lead"],
  },
  {
    id: "t6", name: "New Order → Complete Flow", icon: IC.order, color: "#6366F1",
    desc: "Order হলে invoice generate + WhatsApp confirm + Sheets entry + AI product suggest",
    trigger: "new_order", actions: ["create_invoice", "send_wa", "tg_notify", "sheets_entry", "ai_recommend"],
  },
];

const LOGS = [
  { id: 1, wf: "bKash Payment → সব Channel Confirm", status: "success", time: "2 min ago", detail: "Payment 500 — 8 actions triggered" },
  { id: 2, wf: "Facebook Message → Auto Handle", status: "success", time: "10 min ago", detail: "Auto replied to Rafiq Ahmed" },
  { id: 3, wf: "Instagram DM → Auto Handle", status: "success", time: "25 min ago", detail: "DM replied + lead saved" },
  { id: 4, wf: "New Order → Complete Flow", status: "error", time: "1 hr ago", detail: "Google Sheets not connected" },
  { id: 5, wf: "WhatsApp Message → Auto Reply", status: "success", time: "2 hr ago", detail: "Auto replied to 3 messages" },
  { id: 6, wf: "bKash Payment → সব Channel Confirm", status: "success", time: "3 hr ago", detail: "Payment 1200 — 8 actions triggered" },
];

export default function WorkflowAutomation({ onBack }) {
  const [tab, setTab] = useState("dashboard");
  const [platforms, setPlatforms] = useState(() => {
    const s = {};
    PLATFORMS.forEach(p => { s[p.id] = { connected: false, enabled: true, creds: {} }; });
    return s;
  });
  const [workflows, setWorkflows] = useState([
    { id: 1, name: "bKash Payment → সব Channel Confirm", active: true, tId: "bkash_pay", aIds: ["send_wa", "fb_reply", "ig_reply", "tg_notify", "create_order", "create_invoice", "save_lead", "sheets_entry"], runs: 47, last: "2 min ago" },
    { id: 2, name: "Facebook Message → Auto Handle", active: true, tId: "fb_message", aIds: ["fb_reply", "chatbot_reply", "save_lead", "tg_notify"], runs: 128, last: "10 min ago" },
    { id: 3, name: "New Order → Complete Flow", active: false, tId: "new_order", aIds: ["create_invoice", "send_wa", "tg_notify", "sheets_entry", "ai_recommend"], runs: 0, last: "Never" },
  ]);
  const [showBuilder, setShowBuilder] = useState(false);
  const [step, setStep] = useState(1);
  const [nw, setNw] = useState({ name: "", tId: null, aIds: [] });
  const [connectModal, setConnectModal] = useState(null);
  const [creds, setCreds] = useState({});
  const [toast, setToast] = useState("");

  const T = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const getTrig = (id) => TRIGGERS.find(t => t.id === id);
  const getAct = (id) => ACTIONS.find(a => a.id === id);
  const connected = Object.values(platforms).filter(p => p.connected).length;
  const activeWFs = workflows.filter(w => w.active).length;
  const totalRuns = workflows.reduce((s, w) => s + w.runs, 0);
  const cats = [...new Set(PLATFORMS.map(p => p.cat))];

  const doConnect = (p) => { setConnectModal(p); setCreds({}); };
  const saveCreds = () => {
    setPlatforms(prev => ({ ...prev, [connectModal.id]: { ...prev[connectModal.id], connected: true, creds } }));
    T(connectModal.name + " connected!");
    setConnectModal(null);
  };
  const disconnect = (id) => { setPlatforms(prev => ({ ...prev, [id]: { ...prev[id], connected: false, creds: {} } })); T("Disconnected"); };
  const toggleEnable = (id) => setPlatforms(prev => ({ ...prev, [id]: { ...prev[id], enabled: !prev[id].enabled } }));
  const toggleWF = (id) => setWorkflows(prev => prev.map(w => w.id === id ? { ...w, active: !w.active } : w));
  const deleteWF = (id) => { setWorkflows(prev => prev.filter(w => w.id !== id)); T("Workflow deleted"); };
  const saveWF = () => {
    if (!nw.name || !nw.tId || nw.aIds.length === 0) return;
    setWorkflows(prev => [...prev, { id: Date.now(), name: nw.name, active: true, tId: nw.tId, aIds: nw.aIds, runs: 0, last: "Never" }]);
    setShowBuilder(false); setStep(1); setNw({ name: "", tId: null, aIds: [] });
    T("Workflow saved and activated!");
  };
  const toggleA = (id) => setNw(prev => ({ ...prev, aIds: prev.aIds.includes(id) ? prev.aIds.filter(x => x !== id) : [...prev.aIds, id] }));
  const applyTemplate = (tmpl) => {
    if (workflows.some(w => w.name === tmpl.name)) { T("Already active!"); return; }
    setWorkflows(prev => [...prev, { id: Date.now(), name: tmpl.name, active: true, tId: tmpl.trigger, aIds: tmpl.actions, runs: 0, last: "Never" }]);
    T(tmpl.name + " activated!");
  };

  const C = {
    root: { fontFamily: "'Segoe UI',system-ui,sans-serif", background: "#080d1a", minHeight: "100vh", color: "#e2e8f0", display: "flex", flexDirection: "column" },
    hdr: { background: "linear-gradient(135deg,#0f172a,#1e1b4b)", borderBottom: "1px solid #1e293b", padding: "13px 16px", display: "flex", alignItems: "center", gap: 10 },
    backBtn: { background: "rgba(255,255,255,0.06)", border: "1px solid #334155", borderRadius: 7, color: "#94a3b8", cursor: "pointer", padding: "6px 11px", fontSize: 12, display: "flex", alignItems: "center", gap: 5 },
    tabs: { display: "flex", background: "#0b1120", borderBottom: "1px solid #1e293b", overflowX: "auto" },
    tab: (a) => ({ padding: "11px 13px", fontSize: 11, fontWeight: 700, cursor: "pointer", border: "none", background: "none", color: a ? "#818cf8" : "#475569", borderBottom: a ? "2px solid #818cf8" : "2px solid transparent", whiteSpace: "nowrap" }),
    body: { flex: 1, padding: 13, overflowY: "auto" },
    card: { background: "#0d1526", border: "1px solid #1a2540", borderRadius: 12, padding: 13, marginBottom: 9 },
    secTitle: { fontSize: 10, fontWeight: 800, color: "#475569", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 9 },
    btnP: { background: "linear-gradient(135deg,#4f46e5,#7c3aed)", color: "#fff", border: "none", borderRadius: 9, padding: "10px 15px", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, justifyContent: "center" },
    btnS: { background: "#1a2540", color: "#94a3b8", border: "1px solid #1e293b", borderRadius: 9, padding: "8px 14px", fontSize: 12, cursor: "pointer" },
    btnD: { background: "#1a0a0a", color: "#f87171", border: "1px solid #7f1d1d", borderRadius: 7, padding: "5px 10px", fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 },
    tog: (on) => ({ width: 40, height: 22, borderRadius: 11, background: on ? "linear-gradient(135deg,#4f46e5,#7c3aed)" : "#1a2540", border: "1px solid " + (on ? "#4f46e5" : "#1e293b"), position: "relative", cursor: "pointer", flexShrink: 0, transition: "all 0.2s" }),
    dot: (on) => ({ position: "absolute", top: 3, left: on ? 20 : 3, width: 14, height: 14, borderRadius: "50%", background: on ? "#fff" : "#475569", transition: "left 0.2s" }),
    badge: (c) => ({ background: c + "18", color: c, border: "1px solid " + c + "30", borderRadius: 20, padding: "2px 8px", fontSize: 10, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 3 }),
    inp: { background: "#080d1a", border: "1px solid #1a2540", borderRadius: 8, color: "#e2e8f0", padding: "9px 11px", fontSize: 13, width: "100%", boxSizing: "border-box", outline: "none" },
    overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 12 },
    modal: { background: "#0d1526", border: "1px solid #1a2540", borderRadius: 16, padding: 16, width: "100%", maxWidth: 420, maxHeight: "88vh", overflowY: "auto" },
    toast: { position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg,#14532d,#166534)", color: "#bbf7d0", border: "1px solid #16a34a", borderRadius: 10, padding: "9px 18px", fontSize: 13, fontWeight: 700, zIndex: 200, whiteSpace: "nowrap", boxShadow: "0 4px 24px rgba(0,0,0,0.6)" },
  };

  const Chip = ({ icon, label, color }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 5, background: color + "18", border: "1px solid " + color + "30", borderRadius: 7, padding: "3px 7px" }}>
      <img src={icon} width="12" alt="" />
      <span style={{ fontSize: 10, color, fontWeight: 600 }}>{label}</span>
    </div>
  );

  return (
    <div style={C.root}>
      {toast && <div style={C.toast}>checkmark {toast}</div>}

      <div style={C.hdr}>
        {onBack && <button style={C.backBtn} onClick={onBack}><img src={IC.back} width="12" alt="" /> Back</button>}
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 15, color: "#f1f5f9", display: "flex", alignItems: "center", gap: 7 }}>
            <img src={IC.lightning} width="16" alt="" /> Workflow Automation
          </div>
          <div style={{ fontSize: 10, color: "#475569" }}>{connected} connected • {activeWFs} active • {totalRuns} total runs</div>
        </div>
      </div>

      <div style={C.tabs}>
        {[{ k: "dashboard", l: "Dashboard" }, { k: "workflows", l: "Workflows" }, { k: "templates", l: "Templates" }, { k: "platforms", l: "Platforms" }, { k: "logs", l: "Logs" }].map(t => (
          <button key={t.k} style={C.tab(tab === t.k)} onClick={() => setTab(t.k)}>{t.l}</button>
        ))}
      </div>

      <div style={C.body}>

        {tab === "dashboard" && (
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              {[{ l: "Active", v: activeWFs, c: "#818cf8" }, { l: "Connected", v: connected, c: "#22c55e" }, { l: "Runs", v: totalRuns, c: "#38bdf8" }].map((s, i) => (
                <div key={i} style={{ ...C.card, flex: 1, marginBottom: 0, textAlign: "center", background: "linear-gradient(135deg,#0d1526,#161d35)" }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: s.c }}>{s.v}</div>
                  <div style={{ fontSize: 10, color: "#475569" }}>{s.l}</div>
                </div>
              ))}
            </div>

            <div style={{ ...C.card, background: "linear-gradient(135deg,#0d1526,#1a1550)", border: "1px solid #2d2a7a", marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 12, color: "#818cf8", marginBottom: 8 }}>কীভাবে কাজ করে</div>
              <div style={{ fontSize: 11, color: "#64748b", marginBottom: 8 }}>Customer যেখান থেকে message করবে বা payment দেবে — সেখানেই auto confirm যাবে। আপনাকে কিছু করতে হবে না।</div>
              <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}>
                <Chip icon={IC.bkash} label="Payment" color="#E2136E" />
                <span style={{ color: "#4f46e5", fontWeight: 700, fontSize: 16 }}>+</span>
                <Chip icon={IC.facebook} label="FB Message" color="#1877F2" />
                <span style={{ color: "#4f46e5", fontWeight: 700 }}>→</span>
                {[{ i: IC.whatsapp, l: "WhatsApp", c: "#25D366" }, { i: IC.facebook, l: "FB Reply", c: "#1877F2" }, { i: IC.instagram, l: "IG Reply", c: "#E1306C" }, { i: IC.order, l: "Order", c: "#6366F1" }, { i: IC.invoice, l: "Invoice", c: "#F59E0B" }].map((x, i) => (
                  <Chip key={i} icon={x.i} label={x.l} color={x.c} />
                ))}
              </div>
            </div>

            <div style={C.secTitle}>Active Workflows</div>
            {workflows.filter(w => w.active).length === 0 && (
              <div style={{ ...C.card, color: "#475569", fontSize: 12, textAlign: "center", padding: 20 }}>No active workflows. Create or activate a template!</div>
            )}
            {workflows.filter(w => w.active).map(wf => {
              const trig = getTrig(wf.tId);
              return (
                <div key={wf.id} style={{ ...C.card, borderLeft: "3px solid #4f46e5" }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: "#e2e8f0", marginBottom: 6 }}>{wf.name}</div>
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}>
                    {trig && <Chip icon={trig.icon} label={trig.label} color={trig.color} />}
                    <span style={{ color: "#4f46e5", fontWeight: 700 }}>→</span>
                    <span style={{ fontSize: 10, color: "#475569" }}>{wf.aIds.length} actions • {wf.runs} runs • {wf.last}</span>
                  </div>
                </div>
              );
            })}
            <button style={{ ...C.btnP, width: "100%", marginTop: 6 }} onClick={() => setTab("workflows")}>Manage All Workflows</button>
          </div>
        )}

        {tab === "workflows" && (
          <div>
            <button style={{ ...C.btnP, width: "100%", marginBottom: 12 }} onClick={() => { setShowBuilder(true); setStep(1); setNw({ name: "", tId: null, aIds: [] }); }}>
              + Create New Workflow
            </button>
            {workflows.length === 0 && <div style={{ ...C.card, textAlign: "center", color: "#475569", padding: 24 }}>No workflows yet.</div>}
            {workflows.map(wf => {
              const trig = getTrig(wf.tId);
              const acts = wf.aIds.map(id => getAct(id)).filter(Boolean);
              return (
                <div key={wf.id} style={{ ...C.card, borderLeft: "3px solid " + (wf.active ? "#4f46e5" : "#1e293b") }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div style={{ flex: 1, paddingRight: 8 }}>
                      <div style={{ fontWeight: 700, fontSize: 13, color: "#f1f5f9", marginBottom: 4 }}>{wf.name}</div>
                      <div style={{ display: "flex", gap: 5, alignItems: "center", flexWrap: "wrap" }}>
                        <span style={C.badge(wf.active ? "#22c55e" : "#64748b")}>{wf.active ? "Active" : "Paused"}</span>
                        <span style={{ fontSize: 10, color: "#475569" }}>{wf.runs} runs • {wf.last}</span>
                      </div>
                    </div>
                    <button style={C.tog(wf.active)} onClick={() => toggleWF(wf.id)}>
                      <div style={C.dot(wf.active)} />
                    </button>
                  </div>
                  <div style={{ background: "#080d1a", borderRadius: 8, padding: 8, marginBottom: 8, display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}>
                    {trig && <Chip icon={trig.icon} label={trig.label} color={trig.color} />}
                    <span style={{ color: "#4f46e5", fontWeight: 700 }}>→</span>
                    {acts.map(a => <Chip key={a.id} icon={a.icon} label={a.label.split(" ")[0]} color={a.color} />)}
                  </div>
                  <button style={C.btnD} onClick={() => deleteWF(wf.id)}>
                    <img src={IC.trash} width="11" alt="" /> Delete
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {tab === "templates" && (
          <div>
            <div style={{ ...C.card, background: "linear-gradient(135deg,#0d1526,#1a1550)", border: "1px solid #2d2a7a", marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#818cf8", marginBottom: 3 }}>Smart Templates</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>Ready-made workflows — এক click-এ activate করো</div>
            </div>
            {TEMPLATES.map(tmpl => {
              const already = workflows.some(w => w.name === tmpl.name);
              return (
                <div key={tmpl.id} style={{ ...C.card, borderLeft: "3px solid " + tmpl.color }}>
                  <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 10, background: tmpl.color + "20", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <img src={tmpl.icon} width="24" alt="" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 13, color: "#f1f5f9", marginBottom: 3 }}>{tmpl.name}</div>
                      <div style={{ fontSize: 11, color: "#64748b", marginBottom: 6 }}>{tmpl.desc}</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                        {tmpl.actions.slice(0, 5).map(aId => {
                          const a = getAct(aId);
                          return a ? <Chip key={aId} icon={a.icon} label={a.label.split(" ")[0]} color={a.color} /> : null;
                        })}
                        {tmpl.actions.length > 5 && <span style={{ fontSize: 10, color: "#64748b" }}>+{tmpl.actions.length - 5} more</span>}
                      </div>
                    </div>
                  </div>
                  <button
                    style={{ ...C.btnP, width: "100%", background: already ? "#1a2540" : "linear-gradient(135deg," + tmpl.color + "," + tmpl.color + "bb)", color: already ? "#64748b" : "#fff" }}
                    onClick={() => applyTemplate(tmpl)}
                  >
                    {already ? "Already Active" : "Activate Template"}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {tab === "platforms" && (
          <div>
            {cats.map(cat => (
              <div key={cat} style={{ marginBottom: 16 }}>
                <div style={C.secTitle}>{cat}</div>
                {PLATFORMS.filter(p => p.cat === cat).map(pl => {
                  const st = platforms[pl.id];
                  return (
                    <div key={pl.id} style={{ ...C.card, display: "flex", alignItems: "center", gap: 10, padding: "10px 12px" }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: pl.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <img src={pl.icon} width="22" alt={pl.name} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 13, color: "#f1f5f9" }}>{pl.name}</div>
                        <div style={{ fontSize: 10, color: "#64748b" }}>{pl.desc}</div>
                        {st.connected && <span style={C.badge("#22c55e")}><img src={IC.check} width="8" alt="" /> Connected</span>}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                        {st.connected ? (
                          <>
                            <button style={C.tog(st.enabled)} onClick={() => toggleEnable(pl.id)}>
                              <div style={C.dot(st.enabled)} />
                            </button>
                            <button style={{ ...C.btnD, fontSize: 10, padding: "3px 7px" }} onClick={() => disconnect(pl.id)}>Disconnect</button>
                          </>
                        ) : (
                          <button style={{ background: "linear-gradient(135deg,#1e3a5f,#1e40af)", color: "#93c5fd", border: "1px solid #1d4ed840", borderRadius: 8, padding: "7px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }} onClick={() => doConnect(pl)}>
                            Connect
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {tab === "logs" && (
          <div>
            <div style={C.secTitle}>Recent Activity</div>
            {LOGS.map(log => (
              <div key={log.id} style={{ ...C.card, display: "flex", alignItems: "center", gap: 10, padding: "10px 12px" }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: log.status === "success" ? "#14532d" : "#450a0a", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <img src={log.status === "success" ? IC.check : IC.error} width="14" alt="" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 12, color: "#e2e8f0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{log.wf}</div>
                  <div style={{ fontSize: 10, color: "#64748b" }}>{log.detail}</div>
                </div>
                <div style={{ fontSize: 10, color: "#475569", flexShrink: 0 }}>{log.time}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showBuilder && (
        <div style={C.overlay} onClick={e => e.target === e.currentTarget && setShowBuilder(false)}>
          <div style={C.modal}>
            <div style={{ display: "flex", gap: 5, marginBottom: 14 }}>
              {[1, 2, 3].map(n => <div key={n} style={{ flex: 1, height: 3, borderRadius: 2, background: step >= n ? "#4f46e5" : "#1a2540" }} />)}
            </div>

            {step === 1 && (
              <>
                <div style={{ fontWeight: 800, fontSize: 14, color: "#f1f5f9", marginBottom: 10 }}>Step 1: Workflow-এর নাম</div>
                <input style={{ ...C.inp, marginBottom: 12 }} placeholder="e.g. bKash Payment to WhatsApp Confirm" value={nw.name} onChange={e => setNw(p => ({ ...p, name: e.target.value }))} />
                <button style={{ ...C.btnP, width: "100%" }} onClick={() => nw.name && setStep(2)}>Next</button>
              </>
            )}

            {step === 2 && (
              <>
                <div style={{ fontWeight: 800, fontSize: 14, color: "#f1f5f9", marginBottom: 10 }}>Step 2: কখন শুরু হবে?</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 290, overflowY: "auto", marginBottom: 12 }}>
                  {TRIGGERS.map(t => {
                    const sel = nw.tId === t.id;
                    return (
                      <button key={t.id} onClick={() => setNw(p => ({ ...p, tId: t.id }))} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 11px", borderRadius: 9, border: "2px solid " + (sel ? t.color : "#1a2540"), background: sel ? t.color + "15" : "#080d1a", cursor: "pointer", textAlign: "left" }}>
                        <img src={t.icon} width="18" alt="" />
                        <span style={{ fontSize: 12, color: sel ? t.color : "#e2e8f0", fontWeight: sel ? 700 : 400, flex: 1 }}>{t.label}</span>
                        {sel && <img src={IC.check} width="14" alt="" />}
                      </button>
                    );
                  })}
                </div>
                <div style={{ display: "flex", gap: 7 }}>
                  <button style={C.btnS} onClick={() => setStep(1)}>Back</button>
                  <button style={{ ...C.btnP, flex: 1 }} onClick={() => nw.tId && setStep(3)}>Next</button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div style={{ fontWeight: 800, fontSize: 14, color: "#f1f5f9", marginBottom: 4 }}>Step 3: কী কী হবে?</div>
                <div style={{ fontSize: 11, color: "#64748b", marginBottom: 10 }}>একাধিক action select করো</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 260, overflowY: "auto", marginBottom: 12 }}>
                  {ACTIONS.map(a => {
                    const sel = nw.aIds.includes(a.id);
                    return (
                      <button key={a.id} onClick={() => toggleA(a.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 11px", borderRadius: 9, border: "2px solid " + (sel ? a.color : "#1a2540"), background: sel ? a.color + "15" : "#080d1a", cursor: "pointer", textAlign: "left" }}>
                        <img src={a.icon} width="18" alt="" />
                        <span style={{ fontSize: 12, color: sel ? a.color : "#e2e8f0", fontWeight: sel ? 700 : 400, flex: 1 }}>{a.label}</span>
                        {sel && <img src={IC.check} width="14" alt="" />}
                      </button>
                    );
                  })}
                </div>
                <div style={{ display: "flex", gap: 7 }}>
                  <button style={C.btnS} onClick={() => setStep(2)}>Back</button>
                  <button style={{ ...C.btnP, flex: 1, background: nw.aIds.length > 0 ? "linear-gradient(135deg,#166534,#16a34a)" : "#1a2540" }} onClick={saveWF} disabled={nw.aIds.length === 0}>
                    <img src={IC.check} width="13" alt="" /> Save Workflow
                  </button>
                </div>
              </>
            )}

            <button style={{ width: "100%", marginTop: 8, background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: 12 }} onClick={() => setShowBuilder(false)}>Cancel</button>
          </div>
        </div>
      )}

      {connectModal && (
        <div style={C.overlay} onClick={e => e.target === e.currentTarget && setConnectModal(null)}>
          <div style={C.modal}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: connectModal.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={connectModal.icon} width="26" alt="" />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 14, color: "#f1f5f9" }}>Connect {connectModal.name}</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>{connectModal.desc}</div>
              </div>
            </div>
            {connectModal.fields.map(f => (
              <div key={f.key} style={{ marginBottom: 11 }}>
                <label style={{ display: "block", fontSize: 11, color: "#94a3b8", marginBottom: 5, fontWeight: 600 }}>{f.label}</label>
                <input style={C.inp} placeholder={f.ph} type={f.key.toLowerCase().includes("password") || f.key.toLowerCase().includes("secret") || f.key.toLowerCase().includes("key") ? "password" : "text"} value={creds[f.key] || ""} onChange={e => setCreds(p => ({ ...p, [f.key]: e.target.value }))} />
              </div>
            ))}
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <button style={{ ...C.btnS, flex: 1 }} onClick={() => setConnectModal(null)}>Cancel</button>
              <button style={{ ...C.btnP, flex: 2 }} onClick={saveCreds}>
                <img src={IC.check} width="13" alt="" /> Connect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

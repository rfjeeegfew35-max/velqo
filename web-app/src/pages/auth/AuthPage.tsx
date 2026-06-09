import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../../contexts/AuthContext";
import logoImg from "../../assets/velqo-logo.png";
import { ROBOT_AVATARS } from "../../constants/avatars";

type Tab = "login" | "register";

export default function AuthPage({ defaultTab = "login" }: { defaultTab?: Tab }) {
  const { login, register } = useAuth();
  const [, navigate] = useLocation();
  const [tab, setTab] = useState<Tab>(defaultTab);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");
  const [regAgree, setRegAgree] = useState(false);
  const [regError, setRegError] = useState("");
  const [regLoading, setRegLoading] = useState(false);
  const [strength, setStrength] = useState(0);
  const [selectedAvatar, setSelectedAvatar] = useState(0);

  const checkStrength = (val: string) => {
    let s = 0;
    if (val.length >= 8) s += 25;
    if (/[A-Z]/.test(val)) s += 25;
    if (/[0-9]/.test(val)) s += 25;
    if (/[^A-Za-z0-9]/.test(val)) s += 25;
    setStrength(s);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      await login(loginEmail, loginPassword);
      navigate("/whatsapp");
    } catch (err: unknown) {
      setLoginError(err instanceof Error ? err.message : "Login ব্যর্থ হয়েছে");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError("");
    if (regPassword !== regConfirm) { setRegError("Password মিলছে না"); return; }
    if (regPassword.length < 8) { setRegError("Password কমপক্ষে ৮ অক্ষরের হতে হবে"); return; }
    if (!regAgree) { setRegError("Terms of Service এ সম্মত হন"); return; }
    setRegLoading(true);
    try {
      await register(`${firstName} ${lastName}`.trim(), regEmail, regPassword, selectedAvatar);
      navigate("/verify-otp");
    } catch (err: unknown) {
      setRegError(err instanceof Error ? err.message : "Registration ব্যর্থ হয়েছে");
    } finally {
      setRegLoading(false);
    }
  };

  const strengthColor = strength <= 25 ? "#ef4444" : strength <= 50 ? "#f59e0b" : strength <= 75 ? "#22c55e" : "#06b6d4";

  return (
    <div style={{
      minHeight: "100vh",
      background: "#070714",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 20px",
      fontFamily: "'Rajdhani', 'Inter', sans-serif",
      position: "relative",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;600&display=swap');
        .auth-grid-bg::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image:
            linear-gradient(rgba(108,99,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(108,99,255,0.04) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
          z-index: 0;
        }
        .auth-tab-btn { transition: all 0.3s ease; }
        .auth-tab-btn:hover { color: rgba(255,255,255,0.7) !important; }
        .auth-input-field { transition: all 0.3s ease; }
        .auth-input-field:focus {
          border-color: rgba(108,99,255,0.55) !important;
          background: rgba(108,99,255,0.06) !important;
          box-shadow: 0 0 18px rgba(108,99,255,0.12) !important;
          outline: none;
        }
        .auth-input-field::placeholder { color: rgba(255,255,255,0.18); }
        .auth-submit-btn { transition: all 0.3s ease; position: relative; overflow: hidden; }
        .auth-submit-btn:hover:not(:disabled) {
          box-shadow: 0 0 28px rgba(108,99,255,0.5) !important;
          transform: translateY(-2px);
        }
        .auth-submit-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent, rgba(255,255,255,0.12), transparent);
          transform: translateX(-100%);
          transition: transform 0.5s ease;
        }
        .auth-submit-btn:hover::after { transform: translateX(100%); }
      `}</style>

      <div className="auth-grid-bg" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1, textAlign: "center", marginBottom: 28 }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 6,
        }}>
          <img src={logoImg} alt="Velqo AI 2.0" style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(108,99,255,0.5)" }} />
          <span style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 22,
            fontWeight: 900,
            background: "linear-gradient(135deg, #6c63ff, #00d2ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 3,
          }}>VELQO AI 2.0</span>
        </div>
        <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 11, letterSpacing: 3, fontFamily: "'Orbitron', sans-serif" }}>
          NEXT-GEN AI PLATFORM
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 460 }}>

        <div style={{
          display: "flex",
          background: "rgba(255,255,255,0.04)",
          borderRadius: 14,
          padding: 4,
          marginBottom: 20,
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          {(["login", "register"] as Tab[]).map(t => (
            <button
              key={t}
              className="auth-tab-btn"
              onClick={() => setTab(t)}
              style={{
                flex: 1,
                padding: "11px",
                border: "none",
                borderRadius: 10,
                background: tab === t ? "linear-gradient(135deg, #6c63ff, #00d2ff)" : "transparent",
                color: tab === t ? "#fff" : "rgba(255,255,255,0.35)",
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 2,
                cursor: "pointer",
                boxShadow: tab === t ? "0 4px 20px rgba(108,99,255,0.4)" : "none",
              }}
            >
              {t === "login" ? "LOGIN" : "REGISTER"}
            </button>
          ))}
        </div>

        <div style={{
          background: "linear-gradient(145deg, #0f0f28, #12122a)",
          border: "1px solid rgba(108,99,255,0.18)",
          borderRadius: 24,
          padding: "36px 32px",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 0 60px rgba(108,99,255,0.08), 0 30px 60px rgba(0,0,0,0.5)",
        }}>
          <div style={{
            position: "absolute", top: "-50%", left: "-50%", width: "200%", height: "200%",
            background: "radial-gradient(circle at 60% 30%, rgba(108,99,255,0.05) 0%, transparent 60%)",
            pointerEvents: "none",
          }} />

          {tab === "login" && (
            <form onSubmit={handleLogin}>
              {loginError && (
                <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, padding: "10px 14px", color: "#fca5a5", fontSize: 13, marginBottom: 16 }}>
                  ⚠️ {loginError}
                </div>
              )}
              <div style={{ marginBottom: 18 }}>
                <label style={Lbl}>EMAIL ADDRESS</label>
                <input className="auth-input-field" type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="you@example.com" required style={Inp} />
              </div>
              <div style={{ marginBottom: 8 }}>
                <label style={Lbl}>PASSWORD</label>
                <input className="auth-input-field" type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} placeholder="••••••••" required style={Inp} />
              </div>
              <div style={{ textAlign: "right", marginBottom: 20 }}>
                <a href="#" style={{ color: "rgba(108,99,255,0.6)", fontSize: 11, textDecoration: "none", letterSpacing: 1 }}>Forgot password?</a>
              </div>
              <button type="submit" className="auth-submit-btn" disabled={loginLoading} style={{ ...BtnStyle, opacity: loginLoading ? 0.7 : 1, cursor: loginLoading ? "not-allowed" : "pointer" }}>
                {loginLoading ? "⏳ Logging in..." : "LOGIN →"}
              </button>
              <Divider />
              <div style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: 13 }}>
                Don't have an account?{" "}
                <span onClick={() => setTab("register")} style={{ color: "#6c63ff", fontWeight: 600, cursor: "pointer" }}>Sign Up Free</span>
              </div>
            </form>
          )}

          {tab === "register" && (
            <form onSubmit={handleRegister}>
              {regError && (
                <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, padding: "10px 14px", color: "#fca5a5", fontSize: 13, marginBottom: 16 }}>
                  ⚠️ {regError}
                </div>
              )}

              <div style={{ marginBottom: 22 }}>
                <label style={Lbl}>CHOOSE YOUR AVATAR</label>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 8 }}>
                  {ROBOT_AVATARS.map((avatar, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedAvatar(i)}
                      style={{
                        width: 80, height: 80, borderRadius: "50%",
                        background: "none",
                        border: selectedAvatar === i
                          ? `3px solid ${avatar.color}`
                          : "3px solid rgba(255,255,255,0.08)",
                        boxShadow: selectedAvatar === i
                          ? `0 0 18px ${avatar.color}aa, 0 0 36px ${avatar.color}44`
                          : "none",
                        cursor: "pointer",
                        padding: 0,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        transition: "all 0.25s ease",
                        transform: selectedAvatar === i ? "scale(1.12)" : "scale(1)",
                        outline: "none",
                        overflow: "hidden",
                      }}
                      dangerouslySetInnerHTML={{ __html: avatar.svg }}
                    />
                  ))}
                </div>
                <div style={{ textAlign: "center", marginTop: 10, fontSize: 11, letterSpacing: 1, fontFamily: "'Orbitron', sans-serif", color: ROBOT_AVATARS[selectedAvatar].color }}>
                  AVATAR {selectedAvatar + 1} SELECTED
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
                <div>
                  <label style={Lbl}>FIRST NAME</label>
                  <input className="auth-input-field" type="text" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="Rahim" required style={Inp} />
                </div>
                <div>
                  <label style={Lbl}>LAST NAME</label>
                  <input className="auth-input-field" type="text" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Khan" style={Inp} />
                </div>
              </div>
              <div style={{ marginBottom: 18 }}>
                <label style={Lbl}>EMAIL ADDRESS</label>
                <input className="auth-input-field" type="email" value={regEmail} onChange={e => setRegEmail(e.target.value)} placeholder="you@example.com" required style={Inp} />
              </div>
              <div style={{ marginBottom: 18 }}>
                <label style={Lbl}>PHONE NUMBER</label>
                <input className="auth-input-field" type="tel" value={regPhone} onChange={e => setRegPhone(e.target.value)} placeholder="+880 1XXX-XXXXXX" style={Inp} />
              </div>
              <div style={{ marginBottom: 18 }}>
                <label style={Lbl}>PASSWORD</label>
                <input className="auth-input-field" type="password" value={regPassword} onChange={e => { setRegPassword(e.target.value); checkStrength(e.target.value); }} placeholder="Min 8 characters" required style={Inp} />
                <div style={{ height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2, marginTop: 8, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${strength}%`, background: strengthColor, borderRadius: 2, transition: "width 0.4s ease, background 0.4s ease" }} />
                </div>
              </div>
              <div style={{ marginBottom: 18 }}>
                <label style={Lbl}>CONFIRM PASSWORD</label>
                <input className="auth-input-field" type="password" value={regConfirm} onChange={e => setRegConfirm(e.target.value)} placeholder="Re-enter password" required style={Inp} />
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 20 }}>
                <input type="checkbox" checked={regAgree} onChange={e => setRegAgree(e.target.checked)} style={{ width: 16, height: 16, minWidth: 16, marginTop: 2, accentColor: "#6c63ff", cursor: "pointer" }} />
                <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, lineHeight: 1.5 }}>
                  I agree to the <a href="#" style={{ color: "#6c63ff", textDecoration: "none" }}>Terms of Service</a> and <a href="#" style={{ color: "#6c63ff", textDecoration: "none" }}>Privacy Policy</a>
                </span>
              </div>
              <button type="submit" className="auth-submit-btn" disabled={regLoading} style={{ ...BtnStyle, opacity: regLoading ? 0.7 : 1, cursor: regLoading ? "not-allowed" : "pointer" }}>
                {regLoading ? "⏳ Creating Account..." : "CREATE ACCOUNT →"}
              </button>
              <Divider />
              <div style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: 13 }}>
                Already have an account?{" "}
                <span onClick={() => setTab("login")} style={{ color: "#6c63ff", fontWeight: 600, cursor: "pointer" }}>Login</span>
              </div>
            </form>
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button onClick={() => navigate("/")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.2)", fontSize: 12, cursor: "pointer", letterSpacing: 1, fontFamily: "'Orbitron', sans-serif" }}>
            ← BACK TO HOME
          </button>
        </div>
      </div>
    </div>
  );
}

const Lbl: React.CSSProperties = {
  display: "block",
  color: "rgba(255,255,255,0.4)",
  fontSize: 11,
  letterSpacing: 2,
  textTransform: "uppercase",
  marginBottom: 7,
  fontFamily: "'Orbitron', sans-serif",
};

const Inp: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(108,99,255,0.18)",
  borderRadius: 12,
  padding: "13px 16px",
  color: "#fff",
  fontSize: 15,
  fontFamily: "'Rajdhani', 'Inter', sans-serif",
  boxSizing: "border-box",
};

const BtnStyle: React.CSSProperties = {
  width: "100%",
  padding: 14,
  background: "linear-gradient(135deg, #6c63ff, #00d2ff)",
  border: "none",
  borderRadius: 12,
  color: "#fff",
  fontFamily: "'Orbitron', sans-serif",
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: 2,
};

function Divider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
      <span style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
      <p style={{ color: "rgba(255,255,255,0.22)", fontSize: 11, letterSpacing: 1, margin: 0 }}>or</p>
      <span style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
    </div>
  );
}

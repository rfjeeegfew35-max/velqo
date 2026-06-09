import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { saveAvatarIndex } from "../constants/avatars";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  avatarIndex: number;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, avatarIndex?: number) => Promise<void>;
  verifyOtp: (email: string, code: string) => Promise<void>;
  logout: () => Promise<void>;
  pendingEmail: string | null;
  setPendingEmail: (email: string | null) => void;
  devOtp: string | null;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const API = `/api/auth`;

async function safeJson(r: Response) {
  const text = await r.text();
  if (!text) throw new Error("Server থেকে কোনো response আসেনি");
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Server error (${r.status}): ${text.substring(0, 100)}`);
  }
}

function applyUser(data: { user?: AuthUser }) {
  if (data?.user) {
    saveAvatarIndex(data.user.avatarIndex ?? 0);
    return data.user;
  }
  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const [devOtp, setDevOtp] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API}/me`, { credentials: "include" })
      .then(async r => r.ok ? safeJson(r) : null)
      .then(data => {
        const u = applyUser(data ?? {});
        if (u) setUser(u);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const r = await fetch(`${API}/login`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await safeJson(r);
    if (!r.ok) throw new Error(data.error || "Login ব্যর্থ হয়েছে");
    const u = applyUser(data);
    if (u) setUser(u);
  };

  const register = async (name: string, email: string, password: string, avatarIndex?: number) => {
    const r = await fetch(`${API}/register`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, avatarIndex: avatarIndex ?? 0 }),
    });
    const data = await safeJson(r);
    if (!r.ok) throw new Error(data.error || "Registration ব্যর্থ হয়েছে");
    if (typeof avatarIndex === "number") saveAvatarIndex(avatarIndex);
    setPendingEmail(email);
    if (data.devOtp) setDevOtp(data.devOtp);
  };

  const verifyOtp = async (email: string, code: string) => {
    const r = await fetch(`${API}/verify-otp`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code }),
    });
    const data = await safeJson(r);
    if (!r.ok) throw new Error(data.error || "OTP যাচাই ব্যর্থ হয়েছে");
    const u = applyUser(data);
    if (u) setUser(u);
    setPendingEmail(null);
  };

  const logout = async () => {
    await fetch(`${API}/logout`, { method: "POST", credentials: "include" });
    setUser(null);
    localStorage.removeItem("userAvatarIndex");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, verifyOtp, logout, pendingEmail, setPendingEmail, devOtp }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { apiRequest } from "../lib/api";
type Admin = { id: number; name: string; email: string; role: string };
type AuthContextValue = { admin: Admin | null; loading: boolean; login: (email: string, password: string) => Promise<void>; logout: () => Promise<void> };
const AuthContext = createContext<AuthContextValue | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    apiRequest<{data:{admin:Admin}}>("/auth/me").then(r => setAdmin(r.data.admin)).catch(() => setAdmin(null)).finally(() => setLoading(false));
  }, []);
  async function login(email: string, password: string) {
    const result = await apiRequest<{data:{admin:Admin}}>("/auth/login", { method:"POST", body:JSON.stringify({email,password}) });
    setAdmin(result.data.admin);
  }
  async function logout() {
    await apiRequest("/auth/logout", { method:"POST" });
    setAdmin(null);
  }
  return <AuthContext.Provider value={{admin,loading,login,logout}}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}

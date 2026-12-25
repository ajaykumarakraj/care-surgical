import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
export default function Login() {
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  if (admin) return <Navigate to="/admin" replace />;
  async function submit(e:FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try { await login(email,password); navigate("/admin",{replace:true}); }
    catch(err) { setError(err instanceof Error ? err.message : "Login failed"); }
    finally { setBusy(false); }
  }
  return <main className="login-screen"><form className="login-card" onSubmit={submit}>
    <div className="login-brand"><span className="admin-logo">C<span>+</span></span><div><strong>CareSurgical</strong><small>ADMIN PANEL</small></div></div>
    <h1>Welcome back</h1><p>Sign in to manage products and customer enquiries.</p>
    <label>Email address<input type="email" required autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@example.com"/></label>
    <label>Password<input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password"/></label>
    {error && <div className="login-error">{error}</div>}
    <button className="admin-button login-submit" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
  </form></main>;
}

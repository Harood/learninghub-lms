import { ArrowUpRight, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthLayout } from "./Login.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { getErrorMessage } from "../services/api.js";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await register(form);
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  };

  return <AuthLayout eyebrow="YOUR NEXT CHAPTER" title={<>Make room<br /><em>for more.</em></>} description="A fresh start is closer than you think." switchText="Already learning with us?" switchLabel="Log in" switchTo="/login"><form className="auth-form" onSubmit={submit}><label>Your name<input autoComplete="name" required minLength={2} placeholder="What should we call you?" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label><label>Email address<input type="email" autoComplete="email" required placeholder="you@example.com" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label><label>Password<span className="password-wrap"><input type={showPassword ? "text" : "password"} autoComplete="new-password" minLength={8} required placeholder="At least 8 characters" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /><button type="button" className="password-toggle" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label><label>I'm here as<select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}><option value="student">A student, ready to learn</option><option value="instructor">An instructor, ready to teach</option></select></label>{error && <div className="notice error-notice">{error}</div>}<button className="button button-dark auth-submit" disabled={busy}>{busy ? "Creating your account..." : "Create account"} <ArrowUpRight size={17} /></button></form></AuthLayout>;
}

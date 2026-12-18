import { ArrowLeft, ArrowUpRight, Eye, EyeOff, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getErrorMessage } from "../services/api.js";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login(form);
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  };

  return <AuthLayout eyebrow="GOOD TO SEE YOU" title={<>Welcome<br /><em>back.</em></>} description="Your next little breakthrough is waiting." switchText="New around here?" switchLabel="Create an account" switchTo="/register"><form className="auth-form" onSubmit={submit}><label>Email address<input type="email" autoComplete="email" required placeholder="you@example.com" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label><label>Password<span className="password-wrap"><input type={showPassword ? "text" : "password"} autoComplete="current-password" required placeholder="Your password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /><button type="button" className="password-toggle" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>{error && <div className="notice error-notice">{error}</div>}<button className="button button-dark auth-submit" disabled={busy}>{busy ? "Logging you in..." : "Log in"} <ArrowUpRight size={17} /></button></form></AuthLayout>;
}

function AuthLayout({ eyebrow, title, description, switchText, switchLabel, switchTo, children }) {
  return <section className="auth-page"><div className="container auth-layout"><div className="auth-aside"><Link to="/" className="back-link"><ArrowLeft size={16} /> Back home</Link><div className="auth-aside-copy"><div className="eyebrow"><span className="eyebrow-dot" /> A NOTE TO YOUR FUTURE SELF</div><h2>You don’t need<br />to have it all<br /><em>figured out.</em></h2><p>Just stay curious. We’ll meet you there.</p><Sparkles className="auth-sparkle" size={32} /></div></div><div className="auth-panel"><div className="eyebrow"><span className="eyebrow-dot" /> {eyebrow}</div><h1>{title}</h1><p className="auth-description">{description}</p>{children}<p className="auth-switch">{switchText} <Link to={switchTo}>{switchLabel} <ArrowUpRight size={14} /></Link></p></div></div></section>;
}

export { AuthLayout };

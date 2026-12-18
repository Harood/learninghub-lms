import { ArrowUpRight, GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" to="/" onClick={close}>learn<span>hub</span><i>.</i></Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`nav-links ${open ? "nav-open" : ""}`}>
          <NavLink to="/courses" onClick={close}>Explore courses</NavLink>
          {user ? (
            <>
              <Link to="/dashboard" className="nav-dashboard" onClick={close}><GraduationCap size={17} /> Dashboard</Link>
              <button className="nav-user" onClick={() => { logout(); close(); }}>Log out <span>{user.name.split(" ")[0]}</span></button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={close}>Log in</NavLink>
              <Link className="button button-dark nav-cta" to="/register" onClick={close}>Get started <ArrowUpRight size={16} /></Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

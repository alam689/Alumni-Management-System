import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sun,
  Moon,
  UserPlus,
} from "lucide-react";
import { MODULES } from "../data/modules";
import { useTheme } from "../theme/ThemeContext";
import PaletteMenu from "../components/PaletteMenu";
import "./Login.css";

/* A representative subset — the full 16 would overwhelm the panel. */
const CHIP_MODULES = MODULES.filter((m) =>
  ["directory", "events", "membership", "jobs", "mentorship", "donations", "stories", "analytics"].includes(m.id)
);

export default function Login({ onLogin }) {
  const [show, setShow] = useState(false);
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    onLogin?.();
    navigate("/app");
  };

  return (
    <div className="auth">
      <div className="auth-controls">
        <PaletteMenu />
        <button
          className="icon-btn"
          onClick={toggle}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      {/* ---------- Brand panel ---------- */}
      <section className="auth-brand">
        <span className="wordmark">
          <span className="wordmark-mark">
            <GraduationCap size={19} strokeWidth={2.1} />
          </span>
          <span className="wordmark-text">
            Alumni<b>Connect</b>
          </span>
        </span>

        <div className="auth-brand-body">
          <h1>
            One network.
            <br />
            Every graduate, for life.
          </h1>
          <p>
            Alumni records, events, mentorship, careers and giving — brought
            together in a single platform that keeps your institution and its
            graduates connected long after convocation.
          </p>

          <ul className="chips">
            {CHIP_MODULES.map((m) => (
              <li key={m.id} className="chip">
                <m.icon size={14} strokeWidth={2} />
                {m.short}
              </li>
            ))}
          </ul>
        </div>

        <p className="auth-trust">
          Bank-grade security · Role-based access · Full audit trail
        </p>
      </section>

      {/* ---------- Form panel ---------- */}
      <section className="auth-form">
        <div className="auth-card card fade-in">
          <span className="auth-mark">
            <GraduationCap size={22} strokeWidth={2} />
          </span>

          <h2>Welcome back</h2>
          <p className="auth-sub">
            Sign in to your alumni account to continue.
          </p>

          <form onSubmit={submit}>
            <label className="field">
              <span className="field-label">Email address</span>
              <span className="field-wrap">
                <Mail size={16} />
                <input
                  type="email"
                  placeholder="you@university.edu"
                  autoComplete="email"
                  defaultValue="n.haque@university.edu"
                  required
                />
              </span>
            </label>

            <label className="field">
              <span className="field-label">Password</span>
              <span className="field-wrap">
                <Lock size={16} />
                <input
                  type={show ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  defaultValue="password"
                  required
                />
                <button
                  type="button"
                  className="field-toggle"
                  onClick={() => setShow((s) => !s)}
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </span>
            </label>

            <div className="auth-row">
              <label className="auth-remember">
                <input type="checkbox" defaultChecked />
                Remember me
              </label>
              <a href="#forgot" className="auth-link">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn btn-primary btn-block auth-submit">
              Sign in
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="auth-divider">
            <span>New to the network?</span>
          </div>

          <Link to="/register" className="btn btn-ghost btn-block auth-register">
            <UserPlus size={16} />
            Register as an alumnus
          </Link>

          <p className="auth-hint">
            Demo build — any credentials continue to the dashboard.
          </p>
        </div>

        <p className="auth-copy">
          © 2026 AlumniConnect · University Alumni Association
        </p>
      </section>
    </div>
  );
}

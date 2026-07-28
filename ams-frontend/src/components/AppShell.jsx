import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  PanelLeft,
  Search,
  Sun,
  Moon,
  Bell,
  LogOut,
  Settings,
  LifeBuoy,
} from "lucide-react";
import { MODULES } from "../data/modules";
import { CURRENT_USER } from "../data/mock";
import { useTheme } from "../theme/ThemeContext";
import AiAssistant from "./AiAssistant";
import PaletteMenu from "./PaletteMenu";
import "./AppShell.css";

export default function AppShell({ onLogout }) {
  const [collapsed, setCollapsed] = useState(false);
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const searchRef = useRef(null);

  // Ctrl/Cmd-K focuses search, matching the kbd hint in the field.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className={`shell ${collapsed ? "is-collapsed" : ""}`}>
      <aside className="sidebar">
        <div className="sidebar-head">
          <span className="wordmark">
            <span className="wordmark-mark">
              <GraduationCap size={19} strokeWidth={2.1} />
            </span>
            <span className="wordmark-text">
              Alumni<b>Connect</b>
            </span>
          </span>
        </div>

        <nav className="sidebar-nav" aria-label="Modules">
          <NavLink to="/app" end className="nav-item">
            <LayoutDashboard size={18} strokeWidth={1.9} />
            <span className="nav-label">Dashboard</span>
          </NavLink>

          <p className="nav-section section-label">Modules</p>

          {MODULES.map((m) => (
            <NavLink key={m.id} to={`/app/${m.id}`} className="nav-item" title={m.name}>
              <m.icon size={18} strokeWidth={1.9} />
              <span className="nav-label">{m.short}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-foot">
          <button className="nav-item">
            <Settings size={18} strokeWidth={1.9} />
            <span className="nav-label">Settings</span>
          </button>
          <button className="nav-item">
            <LifeBuoy size={18} strokeWidth={1.9} />
            <span className="nav-label">Help &amp; Support</span>
          </button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <button
            className="icon-btn"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
          >
            <PanelLeft size={18} />
          </button>

          <div className="topbar-search field-wrap">
            <Search size={16} />
            <input
              ref={searchRef}
              type="search"
              placeholder="Search alumni, events, campaigns…"
              aria-label="Search"
            />
            <kbd>Ctrl K</kbd>
          </div>

          <div className="topbar-right">
            <PaletteMenu />

            <button
              className="icon-btn"
              onClick={toggle}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button className="icon-btn has-dot" aria-label="Notifications">
              <Bell size={18} />
              <span className="dot" />
            </button>

            <div className="profile">
              <span className="profile-avatar">{CURRENT_USER.initials}</span>
              <span className="profile-meta">
                <b>{CURRENT_USER.name}</b>
                <small>{CURRENT_USER.org}</small>
              </span>
            </div>

            <button
              className="icon-btn"
              aria-label="Log out"
              onClick={() => {
                onLogout?.();
                navigate("/");
              }}
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>

      <AiAssistant />
    </div>
  );
}

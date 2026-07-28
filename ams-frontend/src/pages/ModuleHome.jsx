import { Link, useParams } from "react-router-dom";
import { ChevronRight, LayoutGrid, Sparkles, Clock3 } from "lucide-react";
import { ModuleKpi, FunctionTile, Panel, Empty } from "../components/ui";
import { moduleById } from "../data/modules";
import "./ModuleHome.css";

/* Deep pages register here; everything else renders this generic layout. */
export default function ModuleHome({ module: passed, children }) {
  const { moduleId } = useParams();
  const mod = passed ?? moduleById(moduleId);

  if (!mod) {
    return (
      <Empty
        icon={LayoutGrid}
        title="Module not found"
        hint="Pick a module from the sidebar to continue."
      />
    );
  }

  return (
    <div className="fade-in" style={{ "--accent": `var(${mod.accent})` }}>
      {/* Breadcrumb */}
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/app">Home</Link>
        <ChevronRight size={13} />
        <span>Modules</span>
        <ChevronRight size={13} />
        <b>{mod.name}</b>
      </nav>

      {/* Header with gradient accent mark */}
      <header className="mod-head">
        <span className="mod-mark">
          <mod.icon size={24} strokeWidth={1.9} />
        </span>
        <div className="mod-head-text">
          <h1 className="page-title">{mod.name}</h1>
          <p className="mod-tagline">{mod.tagline}</p>
        </div>
        <button className="btn btn-primary">
          New
          <ChevronRight size={16} />
        </button>
      </header>

      {/* KPI strip — ModuleHome variant */}
      <div className="kpi-strip">
        {mod.kpis.map((k) => (
          <ModuleKpi key={k.label} {...k} />
        ))}
      </div>

      {/* Deep pages inject their own content here */}
      {children}

      {/* Function tiles */}
      <p className="section-label mod-section">Functions</p>
      <div className="tile-grid">
        {mod.tiles.map((t) => (
          <FunctionTile key={t.name} {...t} />
        ))}
      </div>

      {/* Two-column footer panels */}
      {!children && (
        <div className="mod-two">
          <Panel title="Recent in this module" icon={Clock3}>
            <Empty
              icon={Clock3}
              title="No recent records"
              hint="Activity from this module will appear here."
            />
          </Panel>
          <Panel title="Suggested next steps" icon={Sparkles}>
            <ul className="hints">
              {mod.tiles.slice(0, 4).map((t) => (
                <li key={t.name} className="hint-row">
                  <span className="hint-dot" />
                  <span className="hint-text">
                    <b>{t.name}</b>
                    <small>{t.desc}</small>
                  </span>
                  <span className="hint-count">{t.count}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      )}
    </div>
  );
}

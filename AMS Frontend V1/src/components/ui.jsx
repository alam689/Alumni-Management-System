import { ArrowRight, ArrowUpRight, ArrowDownRight } from "lucide-react";
import "./ui.css";

/* ---------- Delta / trend badge ---------- */
export function Delta({ value, positive = true }) {
  const Icon = positive ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={`delta ${positive ? "tone-green" : "tone-rose"}`}>
      <Icon size={12} strokeWidth={2.5} />
      {value}
    </span>
  );
}

/* ---------- KPI: dashboard variant (clean card + delta badge) ---------- */
export function DashKpi({ label, value, delta, positive }) {
  return (
    <div className="card dash-kpi">
      <span className="dash-kpi-label">{label}</span>
      <div className="dash-kpi-row">
        <span className="dash-kpi-value">{value}</span>
        {delta && <Delta value={delta} positive={positive} />}
      </div>
    </div>
  );
}

/* ---------- KPI: ModuleHome variant (3px tone left border) ---------- */
export function ModuleKpi({ label, value, sub, tone }) {
  return (
    <div className={`card mod-kpi ${tone}`}>
      <span className="mod-kpi-label">{label}</span>
      <span className="mod-kpi-value">{value}</span>
      <span className="mod-kpi-sub">{sub}</span>
    </div>
  );
}

/* ---------- Function tile ---------- */
export function FunctionTile({ icon: Icon, name, desc, count }) {
  return (
    <button className="tile">
      <span className="tile-icon">
        <Icon size={20} strokeWidth={1.9} />
      </span>
      <span className="tile-name">{name}</span>
      <span className="tile-desc">{desc}</span>
      <span className="tile-foot">
        <span className="tile-count">{count}</span>
        <ArrowRight size={15} className="tile-arrow" />
      </span>
    </button>
  );
}

/* ---------- Panel ---------- */
export function Panel({ title, icon: Icon, action, children, className = "" }) {
  return (
    <section className={`panel ${className}`}>
      <div className="panel-head">
        <h3>
          {Icon && <Icon size={16} strokeWidth={2} />}
          {title}
        </h3>
        {action}
      </div>
      {children}
    </section>
  );
}

/* ---------- Status pill ---------- */
export function Pill({ tone = "tone-teal", children }) {
  return <span className={`pill ${tone}`}>{children}</span>;
}

/* ---------- Progress bar (accent-driven) ---------- */
export function Progress({ pct, tone = "tone-teal" }) {
  return (
    <div className="progress" style={{ "--accent": `var(--${tone})` }}>
      <span style={{ width: `${Math.min(pct, 100)}%` }} />
    </div>
  );
}

/* ---------- Horizontal bar list (no chart lib — pure tokens) ---------- */
export function BarList({ data, tone = "tone-teal", format = (v) => v.toLocaleString() }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <ul className="barlist">
      {data.map((d) => (
        <li key={d.label} className={d.tone || tone}>
          <span className="barlist-label">{d.label}</span>
          <span className="barlist-track">
            <span className="barlist-fill" style={{ width: `${(d.value / max) * 100}%` }} />
          </span>
          <span className="barlist-value">{format(d.value)}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Area chart (inline SVG, tone-driven) ---------- */
export function AreaChart({ data, tone = "tone-teal", height = 170 }) {
  const w = 640;
  const h = height;
  const pad = 6;
  const max = Math.max(...data.map((d) => d.value)) * 1.15;
  const step = (w - pad * 2) / (data.length - 1);
  const pts = data.map((d, i) => [pad + i * step, h - pad - (d.value / max) * (h - pad * 2)]);

  // Smooth the polyline with mid-point quadratic curves.
  const line = pts.reduce((acc, [x, y], i, arr) => {
    if (i === 0) return `M ${x} ${y}`;
    const [px, py] = arr[i - 1];
    const cx = (px + x) / 2;
    return `${acc} Q ${px} ${py} ${cx} ${(py + y) / 2} T ${x} ${y}`;
  }, "");
  const area = `${line} L ${pts[pts.length - 1][0]} ${h - pad} L ${pts[0][0]} ${h - pad} Z`;
  const gid = `grad-${tone}`;

  return (
    <div className={`areachart ${tone}`}>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label="Trend over twelve months">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--tc)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--tc)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#${gid})`} />
        <path d={line} fill="none" stroke="var(--tc)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="areachart-axis">
        {data.map((d) => (
          <span key={d.label}>{d.label}</span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Avatar ---------- */
export function Avatar({ initials, tone = "tone-teal", size = 38 }) {
  return (
    <span
      className={`avatar ${tone}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

/* ---------- Empty state ---------- */
export function Empty({ icon: Icon, title, hint }) {
  return (
    <div className="empty">
      {Icon && <Icon size={26} strokeWidth={1.6} />}
      <p className="empty-title">{title}</p>
      {hint && <p className="empty-hint">{hint}</p>}
    </div>
  );
}

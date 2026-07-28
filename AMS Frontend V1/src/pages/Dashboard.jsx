import { Link } from "react-router-dom";
import {
  CalendarDays,
  ChevronRight,
  Building2,
  Globe2,
  TrendingUp,
  Activity,
  ListChecks,
  Ticket,
} from "lucide-react";
import {
  DashKpi,
  Panel,
  BarList,
  AreaChart,
  Pill,
  Progress,
} from "../components/ui";
import { moduleById } from "../data/modules";
import {
  CURRENT_USER,
  DASHBOARD_KPIS,
  ALUMNI_BY_DEPARTMENT,
  ALUMNI_BY_COUNTRY,
  GIVING_TREND,
  ACTIVITY_FEED,
  WORKLIST,
  UPCOMING_EVENTS,
} from "../data/mock";
import "./Dashboard.css";

const LONG_DATE = new Date("2026-07-15T09:00:00").toLocaleDateString("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function Dashboard() {
  return (
    <div className="fade-in">
      {/* Greeting header */}
      <header className="greeting">
        <div>
          <h1 className="greeting-title">
            Good day, {CURRENT_USER.name.split(" ")[1]} 👋
          </h1>
          <p className="greeting-date">
            <CalendarDays size={14} />
            {LONG_DATE}
          </p>
        </div>
        <button className="btn btn-primary">
          Quick Actions
          <ChevronRight size={16} />
        </button>
      </header>

      {/* KPI strip */}
      <div className="dash-strip">
        {DASHBOARD_KPIS.map((k) => (
          <DashKpi key={k.label} {...k} />
        ))}
      </div>

      {/* Giving trend */}
      <Panel
        title="Donations received"
        icon={TrendingUp}
        className="dash-block"
        action={<span className="panel-note">৳ lakh · trailing 12 months</span>}
      >
        <AreaChart data={GIVING_TREND} tone="tone-green" />
      </Panel>

      {/* Two-up distribution */}
      <div className="dash-two">
        <Panel title="Alumni by department" icon={Building2}>
          <BarList data={ALUMNI_BY_DEPARTMENT} tone="tone-blue" />
        </Panel>
        <Panel title="Alumni by country" icon={Globe2}>
          <BarList data={ALUMNI_BY_COUNTRY} />
        </Panel>
      </div>

      {/* Worklist + activity */}
      <div className="dash-two dash-two-wide">
        <Panel
          title="My worklist"
          icon={ListChecks}
          action={
            <button className="btn btn-ghost btn-sm">View all</button>
          }
        >
          <ul className="worklist">
            {WORKLIST.map((w) => (
              <li key={w.ref} className="worklist-row">
                <span className={`ref-chip ${w.tone}`}>{w.ref}</span>
                <span className="worklist-text">
                  <b>{w.title}</b>
                  <small>{w.sub}</small>
                </span>
                <span className="worklist-value">{w.value}</span>
                <Pill tone={w.tone}>{w.status}</Pill>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Recent activity" icon={Activity}>
          <ul className="feed">
            {ACTIVITY_FEED.map((f) => {
              const mod = moduleById(f.module);
              return (
                <li key={f.id} className="feed-row">
                  <span
                    className="feed-icon"
                    style={{ "--accent": `var(${mod.accent})` }}
                  >
                    <mod.icon size={16} strokeWidth={1.9} />
                  </span>
                  <span className="feed-text">
                    <b>{f.title}</b>
                    <small>{f.meta}</small>
                  </span>
                  <span className="feed-time">{f.time}</span>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>

      {/* Upcoming events */}
      <Panel
        title="Upcoming events"
        icon={Ticket}
        className="dash-block"
        action={
          <Link to="/app/events" className="btn btn-ghost btn-sm">
            Open module
          </Link>
        }
      >
        <ul className="evt-list">
          {UPCOMING_EVENTS.map((e) => (
            <li key={e.name} className="evt-row">
              <span className="evt-text">
                <b>{e.name}</b>
                <small>{e.date}</small>
              </span>
              <span className="evt-bar">
                <Progress pct={e.pct} tone={e.tone} />
              </span>
              <span className="evt-seats">{e.seats}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

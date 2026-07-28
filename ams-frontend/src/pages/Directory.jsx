import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, MapPin, Building2, UserSearch, X } from "lucide-react";
import ModuleHome from "./ModuleHome";
import { Avatar, Pill, Panel, Empty } from "../components/ui";
import { moduleById } from "../data/modules";
import { ALUMNI, DIRECTORY_FILTERS } from "../data/mock";
import "./Directory.css";

const mod = moduleById("directory");
const YEARS = [...new Set(ALUMNI.map((a) => a.batch))].sort((a, b) => b - a);

export default function Directory() {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("");
  const [industry, setIndustry] = useState("");
  const [batch, setBatch] = useState("");

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ALUMNI.filter((a) => {
      if (dept && a.dept !== dept) return false;
      if (industry && a.industry !== industry) return false;
      if (batch && String(a.batch) !== batch) return false;
      if (!needle) return true;
      return [a.name, a.company, a.role, a.location, ...a.skills]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [q, dept, industry, batch]);

  const active = Boolean(q || dept || industry || batch);
  const clear = () => {
    setQ("");
    setDept("");
    setIndustry("");
    setBatch("");
  };

  return (
    <ModuleHome module={mod}>
      <Panel
        title="Browse the directory"
        icon={UserSearch}
        className="dir-panel"
        action={
          <span className="panel-note">
            {results.length} of {ALUMNI.length} shown
          </span>
        }
      >
        {/* Filter bar */}
        <div className="dir-filters">
          <span className="field-wrap dir-search">
            <Search size={16} />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, company, role or skill…"
              aria-label="Search alumni"
            />
          </span>

          <span className="field-wrap dir-select">
            <SlidersHorizontal size={15} />
            <select value={dept} onChange={(e) => setDept(e.target.value)} aria-label="Department">
              <option value="">All departments</option>
              {DIRECTORY_FILTERS.dept.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </span>

          <span className="field-wrap dir-select">
            <Building2 size={15} />
            <select value={industry} onChange={(e) => setIndustry(e.target.value)} aria-label="Industry">
              <option value="">All industries</option>
              {DIRECTORY_FILTERS.industry.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </span>

          <span className="field-wrap dir-select">
            <select value={batch} onChange={(e) => setBatch(e.target.value)} aria-label="Graduation year">
              <option value="">All years</option>
              {YEARS.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </span>

          {active && (
            <button className="btn btn-ghost btn-sm dir-clear" onClick={clear}>
              <X size={14} />
              Clear
            </button>
          )}
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <Empty
            icon={UserSearch}
            title="No alumni match those filters"
            hint="Try widening the department, industry or year."
          />
        ) : (
          <ul className="dir-grid">
            {results.map((a) => (
              <li key={a.id} className="dir-card">
                <div className="dir-card-head">
                  <Avatar initials={a.initials} tone={a.tone} size={44} />
                  <div className="dir-card-id">
                    <b>{a.name}</b>
                    <small>
                      {a.degree} · {a.dept}
                    </small>
                  </div>
                  <Pill tone={a.tone}>{a.membership}</Pill>
                </div>

                <p className="dir-role">
                  {a.role} <span className="text-faint">at</span> {a.company}
                </p>

                <p className="dir-loc">
                  <MapPin size={13} />
                  {a.location}
                  <span className="dir-batch">Batch {a.batch}</span>
                </p>

                <ul className="dir-skills">
                  {a.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>

                <div className="dir-actions">
                  <button className="btn btn-ghost btn-sm">View profile</button>
                  <button className="btn btn-primary btn-sm">Connect</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </ModuleHome>
  );
}

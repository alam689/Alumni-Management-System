import { useState } from "react";
import { Briefcase, MapPin, Clock3, Users, GitBranch } from "lucide-react";
import ModuleHome from "./ModuleHome";
import { Panel, Pill, Empty } from "../components/ui";
import { moduleById } from "../data/modules";
import { JOBS, APPLICATION_PIPELINE } from "../data/mock";
import "./Jobs.css";

const mod = moduleById("jobs");
const TYPES = ["All", ...new Set(JOBS.map((j) => j.type))];

export default function Jobs() {
  const [type, setType] = useState("All");
  const shown = type === "All" ? JOBS : JOBS.filter((j) => j.type === type);
  const max = Math.max(...APPLICATION_PIPELINE.map((s) => s.count));

  return (
    <ModuleHome module={mod}>
      {/* Hiring funnel */}
      <Panel
        title="Application pipeline"
        icon={GitBranch}
        className="job-panel"
        action={<span className="panel-note">this quarter</span>}
      >
        <ol className="funnel">
          {APPLICATION_PIPELINE.map((s) => (
            <li key={s.stage} className={`funnel-step ${s.tone}`}>
              <span className="funnel-count">{s.count.toLocaleString()}</span>
              <span className="funnel-stage">{s.stage}</span>
              <span
                className="funnel-bar"
                style={{ width: `${(s.count / max) * 100}%` }}
              />
            </li>
          ))}
        </ol>
      </Panel>

      {/* Openings */}
      <Panel
        title="Open positions"
        icon={Briefcase}
        className="job-panel"
        action={<span className="panel-note">{shown.length} listings</span>}
      >
        <div className="job-tabs" role="tablist" aria-label="Employment type">
          {TYPES.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={type === t}
              className={`evt-tab ${type === t ? "is-active" : ""}`}
              onClick={() => setType(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <Empty icon={Briefcase} title="No openings of this type" />
        ) : (
          <ul className="job-list">
            {shown.map((j) => (
              <li key={j.id} className="job-row">
                <span className="job-logo">{j.logo}</span>

                <span className="job-main">
                  <b>{j.title}</b>
                  <small>{j.company}</small>
                  <span className="job-tags">
                    {j.tags.map((t) => (
                      <span key={t} className="job-tag">
                        {t}
                      </span>
                    ))}
                  </span>
                </span>

                <span className="job-meta">
                  <span>
                    <MapPin size={12} />
                    {j.location}
                  </span>
                  <span>
                    <Clock3 size={12} />
                    {j.posted}
                  </span>
                  <span>
                    <Users size={12} />
                    {j.applicants} applicants
                  </span>
                </span>

                <span className="job-salary">{j.salary}</span>

                <span className="job-status">
                  <Pill tone={j.tone}>{j.status}</Pill>
                  <span className="job-type">{j.type}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </ModuleHome>
  );
}

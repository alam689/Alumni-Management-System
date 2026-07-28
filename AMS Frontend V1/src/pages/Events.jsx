import { useState } from "react";
import { CalendarRange, MapPin, QrCode, Users } from "lucide-react";
import ModuleHome from "./ModuleHome";
import { Panel, Pill, Progress, Empty } from "../components/ui";
import { moduleById } from "../data/modules";
import { EVENTS } from "../data/mock";
import "./Events.css";

const mod = moduleById("events");
const TYPES = ["All", ...new Set(EVENTS.map((e) => e.type))];

export default function Events() {
  const [type, setType] = useState("All");
  const shown = type === "All" ? EVENTS : EVENTS.filter((e) => e.type === type);

  return (
    <ModuleHome module={mod}>
      <Panel
        title="Event schedule"
        icon={CalendarRange}
        className="evt-panel"
        action={
          <button className="btn btn-ghost btn-sm">
            <QrCode size={14} />
            Check-in mode
          </button>
        }
      >
        {/* Type filter tabs */}
        <div className="evt-tabs" role="tablist" aria-label="Event type">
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
          <Empty icon={CalendarRange} title="No events of this type" />
        ) : (
          <div className="table-scroll">
            <table className="table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Date</th>
                  <th>Venue</th>
                  <th className="col-fill">Registration</th>
                  <th className="col-right">Ticket</th>
                  <th className="col-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((e) => {
                  const pct = e.capacity ? (e.registered / e.capacity) * 100 : 0;
                  return (
                    <tr key={e.id}>
                      <td>
                        <span className="cell-stack">
                          <b>{e.name}</b>
                          <small>{e.type}</small>
                        </span>
                      </td>
                      <td className="cell-num">{e.date}</td>
                      <td>
                        <span className="cell-loc">
                          <MapPin size={12} />
                          {e.venue}
                        </span>
                      </td>
                      <td className="col-fill">
                        <span className="evt-reg">
                          <Progress pct={pct} tone={e.tone} />
                          <small>
                            <Users size={11} />
                            {e.registered.toLocaleString()} / {e.capacity.toLocaleString()}
                          </small>
                        </span>
                      </td>
                      <td className="col-right cell-num">{e.price}</td>
                      <td className="col-right">
                        <Pill tone={e.tone}>{e.status}</Pill>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </ModuleHome>
  );
}

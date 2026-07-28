import { Target, Receipt, Award } from "lucide-react";
import ModuleHome from "./ModuleHome";
import { Panel, Pill, Progress } from "../components/ui";
import { moduleById } from "../data/modules";
import { CAMPAIGNS, RECENT_DONATIONS, DONOR_TIERS } from "../data/mock";
import "./Donations.css";

const mod = moduleById("donations");

/* ৳ in lakh/crore — the convention the finance team already reads. */
const taka = (n) =>
  n >= 10000000
    ? `৳${(n / 10000000).toFixed(2)}Cr`
    : `৳${(n / 100000).toFixed(1)}L`;

export default function Donations() {
  return (
    <ModuleHome module={mod}>
      {/* Campaign progress */}
      <Panel
        title="Active campaigns"
        icon={Target}
        className="don-panel"
        action={<span className="panel-note">{CAMPAIGNS.length} accepting gifts</span>}
      >
        <ul className="camp-grid">
          {CAMPAIGNS.map((c) => {
            const pct = (c.raised / c.goal) * 100;
            return (
              <li key={c.id} className="camp-card">
                <div className="camp-head">
                  <b>{c.name}</b>
                  <Pill tone={c.tone}>{Math.round(pct)}%</Pill>
                </div>

                <p className="camp-amount">
                  <span className={`camp-raised ${c.tone}`}>{taka(c.raised)}</span>
                  <span className="text-faint"> of {taka(c.goal)}</span>
                </p>

                <Progress pct={pct} tone={c.tone} />

                <p className="camp-foot">
                  <span>{c.donors.toLocaleString()} donors</span>
                  <span className="text-faint">Closes {c.closes}</span>
                </p>
              </li>
            );
          })}
        </ul>
      </Panel>

      <div className="don-two">
        {/* Recent gifts */}
        <Panel
          title="Recent donations"
          icon={Receipt}
          action={<button className="btn btn-ghost btn-sm">Export</button>}
        >
          <div className="table-scroll">
            <table className="table">
              <thead>
                <tr>
                  <th>Ref</th>
                  <th>Donor</th>
                  <th>Campaign</th>
                  <th className="col-right">Amount</th>
                  <th className="col-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_DONATIONS.map((d) => (
                  <tr key={d.ref}>
                    <td>
                      <span className={`ref-chip ${d.tone}`}>{d.ref}</span>
                    </td>
                    <td>
                      <span className="cell-stack">
                        <b>{d.donor}</b>
                        <small>{d.method}</small>
                      </span>
                    </td>
                    <td className="cell-num">{d.campaign}</td>
                    <td className="col-right cell-amount">{d.amount}</td>
                    <td className="col-right">
                      <Pill tone={d.tone}>{d.status}</Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        {/* Donor recognition */}
        <Panel title="Donor recognition" icon={Award}>
          <ul className="tiers">
            {DONOR_TIERS.map((t) => (
              <li key={t.tier} className="tier-row">
                <span className={`tier-dot ${t.tone}`} />
                <span className="tier-text">
                  <b>{t.tier}</b>
                  <small>{t.threshold}</small>
                </span>
                <span className="tier-count">{t.donors.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </ModuleHome>
  );
}

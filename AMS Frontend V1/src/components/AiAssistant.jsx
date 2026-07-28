import { useState, useRef, useEffect } from "react";
import {
  Sparkles, X, Send, Users, Handshake, HeartHandshake,
  FileText, CalendarDays, ShieldCheck,
} from "lucide-react";
import { askAI, AI_ENABLED } from "../lib/aiClient";
import "./AiAssistant.css";

/* The AI capabilities named in the requirements doc's Future Enhancements,
   each with sample prompts and a canned decision-support answer (demo).
   The assistant surfaces options and evidence; a human always decides. */
const CAPS = [
  {
    group: "Networking Recommendations",
    icon: Users,
    tone: "blue",
    prompts: [
      { q: "Who should I connect with?", a: "Top matches from your batch and field: Shakib Anwar (Principal Engineer, Nimbus Cloud — shares Kubernetes and SRE), Rifat Hasan (Data Scientist, Northwind Labs — overlapping ML interests), and Tahmina Akter (Head of Strategy, Verde Retail — same faculty, complementary domain). Ranked on shared skills, batch proximity and industry. Introductions are only sent once you approve each one." },
      { q: "Which alumni work in fintech abroad?", a: "42 alumni are in fintech outside Bangladesh — concentrated in Singapore (14), London (9) and Toronto (7). Sadia Karim (VP, Meridian Bank, Singapore) is the most connected node. Directory privacy settings exclude 6 further profiles from this list." },
    ],
  },
  {
    group: "Mentor–Mentee Matching",
    icon: Handshake,
    tone: "violet",
    prompts: [
      { q: "Match the 96 pending mentee requests", a: "Proposed 88 pairings on department, industry and stated goals; 8 requests have no suitable mentor (niche: marine engineering, actuarial science). Confidence is high on 61, medium on 27. Nothing is assigned automatically — the mentorship coordinator confirms each pair before either side is notified." },
      { q: "Which mentor pairs are stalling?", a: "48 pairs show no activity in 60+ days. Common signals: no meeting scheduled after the intro, and goals never set. Suggested action: a check-in nudge to both sides, then re-match the 12 pairs that stay silent. Review with the coordinator before sending." },
    ],
  },
  {
    group: "Donation Analytics",
    icon: HeartHandshake,
    tone: "green",
    prompts: [
      { q: "Who is likely to give this quarter?", a: "412 alumni score above 0.7 likelihood, projected at ৳68L. Strongest predictors: prior gift within 18 months, event attendance, and lifetime membership. This is a planning forecast, not a commitment — confirm the outreach list with the fundraising lead before any appeal goes out." },
      { q: "Forecast the Scholarship Endowment close", a: "At the current run rate the Scholarship Endowment reaches ৳1.42Cr of the ৳1.5Cr goal by 31 Dec — a projected 5% shortfall. Closing it likely needs roughly 12 gifts at the Patron tier. Directional estimate; verify against pledges already in the pipeline." },
    ],
  },
  {
    group: "Resume & Career",
    icon: FileText,
    tone: "amber",
    prompts: [
      { q: "Analyse a 2019 CSE graduate's resume", a: "Profile reads mid-level backend: strong Python and ML, thin on system design and leadership evidence. Against the 248 open roles, 14 are a close match and 31 are a stretch. Suggested next steps: quantify project impact, and add the distributed-systems work that's missing. Advisory only — the alumnus decides what to change." },
      { q: "Suggest career paths for this profile", a: "Three viable tracks based on similar alumni trajectories: (1) Data Science → ML Engineering (most common, 38 alumni), (2) Analytics → Product Management (24 alumni), (3) Research → PhD (11 alumni). Each is a pattern from real outcomes, not a prediction about this individual." },
    ],
  },
  {
    group: "Events & Engagement",
    icon: CalendarDays,
    tone: "teal",
    prompts: [
      { q: "Who is likely to attend the reunion?", a: "1,840 alumni score above 0.6 attendance likelihood — driven by batch milestone year, distance from campus, and past attendance. The Golden Jubilee is already at capacity, so the model suggests opening a waitlist rather than widening the invite. Confirm with the events team." },
      { q: "Draft a reunion invitation email", a: "Draft outline: (1) warm open tied to the 50-year milestone, (2) date, venue and what's on the programme, (3) ticket tiers and the waitlist, (4) a clear RSVP call to action. I can expand any section into full copy — all drafts need human review and approval before sending." },
    ],
  },
  {
    group: "Data Quality & Compliance",
    icon: ShieldCheck,
    tone: "rose",
    prompts: [
      { q: "Find duplicate alumni records", a: "37 likely duplicates detected by student ID, NID and name similarity; 22 are high-confidence. Recommend a merge review queue. I never delete or merge records — an operator confirms each one." },
      { q: "Check this export for privacy issues", a: "The export includes 1,046 profiles whose owners restricted visibility, and 318 who opted out of contact. Recommend excluding both groups, or re-scoping the export. Flagged for the data protection officer — nothing is exported until a human approves." },
    ],
  },
];

const ANSWER_MAP = Object.fromEntries(
  CAPS.flatMap((c) => c.prompts.map((p) => [p.q, p.a]))
);

const GENERIC =
  "I can help across the alumni directory, mentorship, events, careers, giving and data quality — with recommendations, matching, forecasting, drafting and compliance checks. I surface options and evidence; a human always makes the final decision.";

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hello 👋 I'm the AlumniConnect assistant. Ask me to recommend connections, match mentors, forecast giving, or run a data-quality check. Try a suggestion below.",
    },
  ]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const bodyRef = useRef(null);

  // Bring the latest question to the top so its answer reads from the start,
  // rather than jumping to the bottom and hiding the answer's opening.
  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const users = body.querySelectorAll(".ai-msg.user");
    const last = users[users.length - 1];
    if (last) {
      body.scrollTo({ top: last.offsetTop - 12, behavior: "smooth" });
    } else {
      body.scrollTop = body.scrollHeight;
    }
  }, [messages, typing, open]);

  const ask = async (question) => {
    const q = question.trim();
    if (!q || typing) return;

    // Build the API conversation (user/assistant turns) before adding this one.
    const convo = messages
      .filter((m) => m.from === "user" || m.from === "bot")
      .map((m) => ({ role: m.from === "user" ? "user" : "assistant", content: m.text }));
    convo.push({ role: "user", content: q });
    while (convo.length && convo[0].role !== "user") convo.shift();

    setMessages((m) => [...m, { from: "user", text: q }]);
    setDraft("");
    setTyping(true);

    const fallback = () =>
      new Promise((r) => setTimeout(() => r(ANSWER_MAP[q] || GENERIC), 500));

    let reply;
    try {
      reply = AI_ENABLED ? await askAI(convo) : await fallback();
    } catch {
      reply = ANSWER_MAP[q] || GENERIC; // backend unreachable → graceful demo answer
    }
    setTyping(false);
    setMessages((m) => [...m, { from: "bot", text: reply }]);
  };

  return (
    <>
      {!open && (
        <button className="ai-fab" onClick={() => setOpen(true)} aria-label="Open AI Assistant">
          <span className="spark"><Sparkles size={16} /></span>
          <span className="fab-text">AI Assistant</span>
          <span className="fab-dot" />
        </button>
      )}

      {open && (
        <section className="ai-panel" role="dialog" aria-label="AI Assistant">
          <header className="ai-head">
            <div className="ai-mark"><Sparkles size={18} /></div>
            <div className="ai-title">
              <b>AlumniConnect Assistant</b>
              <span>Decision support · humans decide</span>
            </div>
            <button className="ai-close" onClick={() => setOpen(false)} aria-label="Close">
              <X size={17} />
            </button>
          </header>

          <div className="ai-body" ref={bodyRef}>
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.from}`}>{m.text}</div>
            ))}
            {typing && (
              <div className="ai-msg bot">
                <span className="ai-typing"><i /><i /><i /></span>
              </div>
            )}

            <div className="ai-caps">
              {CAPS.map((c) => (
                <div className="ai-cap" key={c.group} style={{ "--tc": `var(--tone-${c.tone})` }}>
                  <div className="ai-cap-label"><c.icon size={13} /> {c.group}</div>
                  <div className="ai-suggest">
                    {c.prompts.map((p) => (
                      <button key={p.q} className="ai-chip" onClick={() => ask(p.q)}>
                        {p.q}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            className="ai-foot"
            onSubmit={(e) => {
              e.preventDefault();
              ask(draft);
            }}
          >
            <div className="ai-input">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask the assistant…"
                aria-label="Message"
              />
            </div>
            <button className="ai-send" type="submit" disabled={!draft.trim()} aria-label="Send">
              <Send size={17} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User, Calendar, Droplet, CreditCard, Phone, Mail, ShieldAlert,
  MapPin, Building2, Briefcase, GraduationCap, Link2, Share2,
  Users2, UserPlus, ArrowLeft, Sun, Moon, Home, Hash, Award,
  FileText, Globe, Eye, IdCard,
} from "lucide-react";
import { useTheme } from "../theme/ThemeContext";
import PaletteMenu from "../components/PaletteMenu";
import SearchableSelect from "../components/SearchableSelect";
import {
  DIVISIONS, DISTRICTS, UPAZILAS, BLOOD_GROUPS, GENDERS, OCCUPATIONS,
  DEPARTMENTS, DEGREES, PASSING_YEARS, INDUSTRIES, MEMBERSHIP_TYPES,
} from "../data/geo";
import "./Register.css";

/* Labelled wrapper for a native input. */
function Field({ label, icon: Icon, span, children }) {
  return (
    <div className={`field ${span ? `span-${span}` : ""}`}>
      <label className="field-label">{label}</label>
      <div className="field-wrap">
        {Icon && <Icon size={16} />}
        {children}
      </div>
    </div>
  );
}

/* Labelled searchable combobox. */
function ComboField({ label, span, ...rest }) {
  return (
    <div className={`field ${span ? `span-${span}` : ""}`}>
      <label className="field-label">{label}</label>
      <SearchableSelect name={label} {...rest} />
    </div>
  );
}

export default function Register() {
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();

  // Cascading geography — clearing a level clears everything below it.
  const [division, setDivision] = useState("");
  const [district, setDistrict] = useState("");
  const [thana, setThana] = useState("");
  const [union, setUnion] = useState("");

  // Academic + professional
  const [dept, setDept] = useState("");
  const [degree, setDegree] = useState("");
  const [year, setYear] = useState("");
  const [gender, setGender] = useState("");
  const [blood, setBlood] = useState("");
  const [occupation, setOccupation] = useState("");
  const [industry, setIndustry] = useState("");
  const [membership, setMembership] = useState("Free Membership");

  const districtOpts = division ? DISTRICTS[division] || [] : [];
  const thanaOpts = district ? UPAZILAS[district] || [] : [];

  const onDivision = (v) => { setDivision(v); setDistrict(""); setThana(""); setUnion(""); };
  const onDistrict = (v) => { setDistrict(v); setThana(""); setUnion(""); };
  const onThana = (v) => { setThana(v); setUnion(""); };

  const submit = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="reg-page">
      <header className="reg-topbar">
        <span className="wordmark">
          <span className="wordmark-mark">
            <GraduationCap size={19} strokeWidth={2.1} />
          </span>
          <span className="wordmark-text">
            Alumni<b>Connect</b>
          </span>
        </span>

        <div className="rt-spacer" />

        <PaletteMenu />
        <button
          className="icon-btn"
          onClick={toggle}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="btn btn-ghost" onClick={() => navigate("/")}>
          <ArrowLeft size={15} />
          Sign in
        </button>
      </header>

      <div className="reg-container fade-in">
        <div className="reg-hero">
          <h1>Join the alumni network</h1>
          <p>
            Complete your details to register. Applications are verified against
            the university's student records and approved by the alumni
            association before your profile goes live.
          </p>
        </div>

        <form onSubmit={submit}>
          {/* 1 — Personal Details */}
          <section className="panel reg-section">
            <div className="panel-head">
              <h3><span className="step">1</span> Personal Details</h3>
            </div>
            <div className="reg-body">
              <div className="reg-grid">
                <Field label="Full name" icon={User} span={2}>
                  <input type="text" placeholder="e.g. Tanvir Ahmed" required />
                </Field>
                <Field label="Date of birth" icon={Calendar}>
                  <input type="date" />
                </Field>
                <Field label="Father's name" icon={User}>
                  <input type="text" placeholder="Father's full name" />
                </Field>
                <Field label="Mother's name" icon={User}>
                  <input type="text" placeholder="Mother's full name" />
                </Field>
                <ComboField
                  label="Gender" options={GENDERS} value={gender} onChange={setGender}
                  placeholder="Select gender"
                />
                <ComboField
                  label="Blood group" options={BLOOD_GROUPS} value={blood} onChange={setBlood}
                  placeholder="Select group" icon={Droplet}
                />
                <Field label="NID / Birth Reg. No." icon={CreditCard} span={2}>
                  <input type="text" placeholder="10 / 13 / 17-digit number" inputMode="numeric" />
                </Field>
              </div>
            </div>
          </section>

          {/* 2 — Contact & Emergency */}
          <section className="panel reg-section">
            <div className="panel-head">
              <h3><span className="step">2</span> Contact &amp; Emergency</h3>
            </div>
            <div className="reg-body">
              <div className="reg-grid">
                <Field label="Mobile number" icon={Phone}>
                  <input type="tel" placeholder="01XXXXXXXXX" required />
                </Field>
                <Field label="Email address" icon={Mail} span={2}>
                  <input type="email" placeholder="you@email.com" required />
                </Field>
                <Field label="Emergency contact name" icon={ShieldAlert}>
                  <input type="text" placeholder="Relative / guardian" />
                </Field>
                <Field label="Emergency contact number" icon={Phone}>
                  <input type="tel" placeholder="01XXXXXXXXX" />
                </Field>
              </div>
            </div>
          </section>

          {/* 3 — Academic History */}
          <section className="panel reg-section">
            <div className="panel-head">
              <h3><span className="step">3</span> Academic History</h3>
            </div>
            <div className="reg-body">
              <div className="reg-grid">
                <Field label="Student ID" icon={IdCard}>
                  <input type="text" placeholder="e.g. 14-CSE-018" required />
                </Field>
                <Field label="Registration number" icon={Hash}>
                  <input type="text" placeholder="University registration no." />
                </Field>
                <ComboField
                  label="Department" options={DEPARTMENTS} value={dept} onChange={setDept}
                  placeholder="Search department…" icon={Building2}
                />
                <ComboField
                  label="Degree" options={DEGREES} value={degree} onChange={setDegree}
                  placeholder="Select degree" icon={GraduationCap}
                />
                <ComboField
                  label="Passing year" options={PASSING_YEARS} value={year} onChange={setYear}
                  placeholder="Select year" icon={Calendar}
                />
                <Field label="Batch / Session" icon={Users2}>
                  <input type="text" placeholder="e.g. 2014–15" />
                </Field>
                <Field label="Result (CGPA)" icon={Award}>
                  <input type="text" placeholder="e.g. 3.72 / 4.00" inputMode="decimal" />
                </Field>
                <Field label="Faculty" icon={Building2} span={2}>
                  <input type="text" placeholder="e.g. Faculty of Engineering" />
                </Field>
              </div>
            </div>
          </section>

          {/* 4 — Address (cascading, searchable) */}
          <section className="panel reg-section">
            <div className="panel-head">
              <h3><span className="step">4</span> Address</h3>
            </div>
            <div className="reg-body">
              <div className="reg-grid">
                <ComboField
                  label="Division" options={DIVISIONS} value={division} onChange={onDivision}
                  placeholder="Search division…" icon={MapPin}
                />
                <ComboField
                  label="District / Zila" options={districtOpts} value={district} onChange={onDistrict}
                  placeholder={division ? "Search district…" : "Select division first"}
                  disabled={!division} icon={MapPin}
                />
                <ComboField
                  label="Upazila / Thana" options={thanaOpts} value={thana} onChange={onThana}
                  placeholder={district ? "Search or type thana…" : "Select district first"}
                  disabled={!district} allowCustom icon={Building2}
                />
                <ComboField
                  label="Union / Pourashava" options={[]} value={union} onChange={setUnion}
                  placeholder={thana ? "Type union / pourashava…" : "Select thana first"}
                  disabled={!thana} allowCustom icon={Home}
                />
                <Field label="Village / Ward" icon={Home}>
                  <input type="text" placeholder="Village or ward no." />
                </Field>
                <Field label="Post code" icon={Hash}>
                  <input type="text" placeholder="e.g. 1207" inputMode="numeric" />
                </Field>
                <Field label="Holding / Road / Area" icon={MapPin} span={3}>
                  <input type="text" placeholder="House / holding, road, area" />
                </Field>
              </div>
            </div>
          </section>

          {/* 5 — Employment & Skills */}
          <section className="panel reg-section">
            <div className="panel-head">
              <h3><span className="step">5</span> Employment &amp; Skills</h3>
            </div>
            <div className="reg-body">
              <div className="reg-grid">
                <ComboField
                  label="Occupation" options={OCCUPATIONS} value={occupation} onChange={setOccupation}
                  placeholder="Search occupation…" allowCustom icon={Briefcase}
                />
                <ComboField
                  label="Industry" options={INDUSTRIES} value={industry} onChange={setIndustry}
                  placeholder="Select industry" allowCustom icon={Building2}
                />
                <Field label="Current organisation" icon={Building2}>
                  <input type="text" placeholder="e.g. Brightpath Ltd." />
                </Field>
                <Field label="Designation" icon={Briefcase}>
                  <input type="text" placeholder="e.g. Engineering Manager" />
                </Field>
                <Field label="Country of residence" icon={Globe}>
                  <input type="text" placeholder="e.g. Bangladesh" />
                </Field>
                <Field label="Skills" icon={Award} span={3}>
                  <input type="text" placeholder="Comma separated — e.g. Go, Distributed Systems, Leadership" />
                </Field>
                <Field label="Certifications" icon={Award} span={3}>
                  <input type="text" placeholder="Comma separated — e.g. PMP, AWS Solutions Architect" />
                </Field>
              </div>
            </div>
          </section>

          {/* 6 — Social & Resume */}
          <section className="panel reg-section">
            <div className="panel-head">
              <h3>
                <span className="step">6</span> Social &amp; Resume
                <span className="pill tone-teal reg-optional">Optional</span>
              </h3>
            </div>
            <div className="reg-body">
              <div className="reg-grid">
                <Field label="LinkedIn" icon={Link2}>
                  <input type="text" placeholder="linkedin.com/in/username" />
                </Field>
                <Field label="Facebook" icon={Share2}>
                  <input type="text" placeholder="facebook.com/username" />
                </Field>
                <Field label="Personal website" icon={Globe}>
                  <input type="text" placeholder="https://…" />
                </Field>
                <Field label="Profile picture" icon={User}>
                  <input type="file" accept="image/*" />
                </Field>
                <Field label="Resume / CV" icon={FileText} span={2}>
                  <input type="file" accept=".pdf,.doc,.docx" />
                </Field>
              </div>
            </div>
          </section>

          {/* 7 — Membership & Privacy */}
          <section className="panel reg-section">
            <div className="panel-head">
              <h3><span className="step">7</span> Membership &amp; Privacy</h3>
            </div>
            <div className="reg-body">
              <div className="reg-grid">
                <ComboField
                  label="Membership type" options={MEMBERSHIP_TYPES} value={membership}
                  onChange={setMembership} placeholder="Select plan" icon={Award} span={2}
                />
              </div>

              <p className="section-label reg-privacy-label">
                <Eye size={13} /> Who can see these fields
              </p>
              <div className="reg-privacy">
                {[
                  ["Show my email address", false],
                  ["Show my mobile number", false],
                  ["Show my employment details", true],
                  ["List me in the public directory", true],
                  ["Allow mentorship requests", true],
                  ["Allow job alerts by email", true],
                ].map(([label, on]) => (
                  <label key={label} className="reg-toggle">
                    <input type="checkbox" defaultChecked={on} />
                    {label}
                  </label>
                ))}
              </div>
            </div>
          </section>

          <div className="reg-actions">
            <label className="reg-consent">
              <input type="checkbox" defaultChecked required />
              I confirm the information is accurate and accept the alumni
              association's constitution &amp; data policy.
            </label>
            <button type="submit" className="btn btn-primary reg-submit">
              <UserPlus size={17} />
              Create membership
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* Demo data. Shapes mirror the entity list in the requirements doc so this
   can be swapped for real API responses without touching the components. */

export const CURRENT_USER = {
  name: "Dr. Nasreen Haque",
  role: "Alumni Association",
  initials: "NH",
  org: "University Alumni Office",
};

/* ---------- Dashboard ---------- */

export const DASHBOARD_KPIS = [
  { label: "Total Alumni", value: "24,180", delta: "+412", positive: true },
  { label: "Active Members", value: "14,208", delta: "+12.4%", positive: true },
  { label: "Raised This Year", value: "৳2.84Cr", delta: "+18.9%", positive: true },
  { label: "Engagement Rate", value: "40.7%", delta: "-1.2%", positive: false },
];

export const ALUMNI_BY_DEPARTMENT = [
  { label: "Computer Science", value: 4180 },
  { label: "Business Administration", value: 3640 },
  { label: "Electrical Engineering", value: 2980 },
  { label: "Civil Engineering", value: 2410 },
  { label: "Economics", value: 1920 },
  { label: "Pharmacy", value: 1460 },
  { label: "Law", value: 1180 },
  { label: "Architecture", value: 860 },
];

export const ALUMNI_BY_COUNTRY = [
  { label: "Bangladesh", value: 16420, tone: "tone-teal" },
  { label: "United States", value: 2810, tone: "tone-blue" },
  { label: "United Kingdom", value: 1240, tone: "tone-violet" },
  { label: "Canada", value: 980, tone: "tone-green" },
  { label: "Australia", value: 720, tone: "tone-amber" },
  { label: "Other (58)", value: 2010, tone: "tone-rose" },
];

export const GIVING_TREND = [
  { label: "Jan", value: 14 },
  { label: "Feb", value: 22 },
  { label: "Mar", value: 18 },
  { label: "Apr", value: 31 },
  { label: "May", value: 27 },
  { label: "Jun", value: 38 },
  { label: "Jul", value: 34 },
  { label: "Aug", value: 46 },
  { label: "Sep", value: 41 },
  { label: "Oct", value: 52 },
  { label: "Nov", value: 48 },
  { label: "Dec", value: 61 },
];

export const ACTIVITY_FEED = [
  {
    id: 1,
    module: "donations",
    title: "Tanvir Ahmed pledged ৳50,000",
    meta: "Scholarship Endowment Fund",
    time: "12m ago",
  },
  {
    id: 2,
    module: "profiles",
    title: "18 profiles cleared verification",
    meta: "Batch of 2024 · Computer Science",
    time: "48m ago",
  },
  {
    id: 3,
    module: "jobs",
    title: "Brightpath Ltd. posted 3 openings",
    meta: "Senior Engineer · Analyst · Intern",
    time: "2h ago",
  },
  {
    id: 4,
    module: "events",
    title: "Golden Jubilee Reunion hit capacity",
    meta: "1,200 registrations · waitlist open",
    time: "4h ago",
  },
  {
    id: 5,
    module: "mentorship",
    title: "24 new mentor–mentee pairs matched",
    meta: "Autumn mentorship cycle",
    time: "6h ago",
  },
  {
    id: 6,
    module: "membership",
    title: "412 memberships expire this month",
    meta: "Renewal campaign queued",
    time: "9h ago",
  },
];

export const WORKLIST = [
  {
    ref: "VER-1042",
    title: "Verify alumni registration",
    sub: "Rifat Hasan · CSE · Batch 2019",
    value: "132 queued",
    status: "Pending",
    tone: "tone-amber",
  },
  {
    ref: "MEM-0318",
    title: "Approve lifetime membership",
    sub: "Sadia Karim · Payment confirmed",
    value: "৳25,000",
    status: "Review",
    tone: "tone-blue",
  },
  {
    ref: "DON-2211",
    title: "Issue tax receipt",
    sub: "Zahid Chowdhury · Research Fund",
    value: "৳1,20,000",
    status: "Due",
    tone: "tone-rose",
  },
  {
    ref: "EVT-0092",
    title: "Confirm venue contract",
    sub: "Golden Jubilee Reunion · 12 Dec",
    value: "1,200 seats",
    status: "Approved",
    tone: "tone-green",
  },
  {
    ref: "JOB-0475",
    title: "Moderate employer posting",
    sub: "Brightpath Ltd. · Senior Engineer",
    value: "3 roles",
    status: "Review",
    tone: "tone-blue",
  },
];

export const UPCOMING_EVENTS = [
  { name: "Golden Jubilee Reunion", date: "12 Dec 2026", seats: "1,200 / 1,200", tone: "tone-rose", pct: 100 },
  { name: "Tech Alumni Meetup", date: "18 Dec 2026", seats: "184 / 250", tone: "tone-blue", pct: 74 },
  { name: "Career Fair — Winter", date: "09 Jan 2027", seats: "620 / 1,000", tone: "tone-amber", pct: 62 },
  { name: "Research Webinar Series", date: "22 Jan 2027", seats: "310 / 500", tone: "tone-violet", pct: 62 },
];

/* ---------- Directory ---------- */

export const ALUMNI = [
  { id: 1, name: "Tanvir Ahmed", initials: "TA", batch: 2014, dept: "Computer Science", degree: "BSc Engg.", company: "Brightpath Ltd.", role: "Engineering Manager", location: "Dhaka, Bangladesh", industry: "Technology", membership: "Lifetime", tone: "tone-teal", skills: ["Distributed Systems", "Go", "Leadership"] },
  { id: 2, name: "Sadia Karim", initials: "SK", batch: 2016, dept: "Business Administration", degree: "BBA", company: "Meridian Bank", role: "Vice President", location: "Singapore", industry: "Finance", membership: "Lifetime", tone: "tone-teal", skills: ["Risk", "Corporate Banking"] },
  { id: 3, name: "Rifat Hasan", initials: "RH", batch: 2019, dept: "Computer Science", degree: "BSc Engg.", company: "Northwind Labs", role: "Data Scientist", location: "Toronto, Canada", industry: "Technology", membership: "Annual", tone: "tone-blue", skills: ["ML", "Python", "NLP"] },
  { id: 4, name: "Zahid Chowdhury", initials: "ZC", batch: 2008, dept: "Electrical Engineering", degree: "MSc Engg.", company: "Grid Power PLC", role: "Chief Engineer", location: "Dhaka, Bangladesh", industry: "Energy", membership: "Lifetime", tone: "tone-teal", skills: ["Power Systems", "SCADA"] },
  { id: 5, name: "Farhana Islam", initials: "FI", batch: 2012, dept: "Pharmacy", degree: "BPharm", company: "Helix Therapeutics", role: "Research Lead", location: "Boston, USA", industry: "Healthcare", membership: "Premium", tone: "tone-violet", skills: ["Clinical Trials", "Regulatory"] },
  { id: 6, name: "Imran Kabir", initials: "IK", batch: 2021, dept: "Economics", degree: "BSS", company: "Policy Institute", role: "Analyst", location: "Dhaka, Bangladesh", industry: "Public Sector", membership: "Free", tone: "tone-amber", skills: ["Econometrics", "Stata"] },
  { id: 7, name: "Naushin Rahman", initials: "NR", batch: 2017, dept: "Architecture", degree: "BArch", company: "Studio Vertex", role: "Principal Architect", location: "London, UK", industry: "Construction", membership: "Annual", tone: "tone-blue", skills: ["Urban Design", "Revit"] },
  { id: 8, name: "Arif Mahmud", initials: "AM", batch: 2010, dept: "Civil Engineering", degree: "BSc Engg.", company: "Delta Infrastructure", role: "Project Director", location: "Dubai, UAE", industry: "Construction", membership: "Lifetime", tone: "tone-teal", skills: ["Structures", "PMP"] },
  { id: 9, name: "Mehjabin Sultana", initials: "MS", batch: 2020, dept: "Law", degree: "LLB", company: "Chambers & Co.", role: "Associate Counsel", location: "Dhaka, Bangladesh", industry: "Legal", membership: "Annual", tone: "tone-blue", skills: ["Corporate Law", "Compliance"] },
  { id: 10, name: "Shakib Anwar", initials: "SA", batch: 2015, dept: "Computer Science", degree: "MSc CS", company: "Nimbus Cloud", role: "Principal Engineer", location: "Sydney, Australia", industry: "Technology", membership: "Premium", tone: "tone-violet", skills: ["Kubernetes", "Rust", "SRE"] },
  { id: 11, name: "Tahmina Akter", initials: "TAk", batch: 2013, dept: "Business Administration", degree: "MBA", company: "Verde Retail", role: "Head of Strategy", location: "Dhaka, Bangladesh", industry: "Retail", membership: "Lifetime", tone: "tone-teal", skills: ["Strategy", "Growth"] },
  { id: 12, name: "Kamrul Hassan", initials: "KH", batch: 2006, dept: "Electrical Engineering", degree: "PhD", company: "Institute of Technology", role: "Professor", location: "Kuala Lumpur, Malaysia", industry: "Education", membership: "Lifetime", tone: "tone-teal", skills: ["Signal Processing", "Research"] },
];

export const DIRECTORY_FILTERS = {
  dept: ["Computer Science", "Business Administration", "Electrical Engineering", "Civil Engineering", "Economics", "Pharmacy", "Law", "Architecture"],
  industry: ["Technology", "Finance", "Healthcare", "Construction", "Energy", "Legal", "Retail", "Education", "Public Sector"],
  membership: ["Free", "Annual", "Lifetime", "Premium"],
};

/* ---------- Events ---------- */

export const EVENTS = [
  { id: 1, name: "Golden Jubilee Reunion", type: "Reunion", date: "12 Dec 2026", venue: "Central Campus Grounds", registered: 1200, capacity: 1200, price: "৳2,500", status: "Sold out", tone: "tone-rose" },
  { id: 2, name: "Tech Alumni Meetup", type: "Meetup", date: "18 Dec 2026", venue: "Innovation Hub, Dhaka", registered: 184, capacity: 250, price: "Free", status: "Open", tone: "tone-green" },
  { id: 3, name: "Career Fair — Winter", type: "Career Fair", date: "09 Jan 2027", venue: "Convention Centre", registered: 620, capacity: 1000, price: "Free", status: "Open", tone: "tone-green" },
  { id: 4, name: "Research Webinar Series", type: "Webinar", date: "22 Jan 2027", venue: "Zoom", registered: 310, capacity: 500, price: "Free", status: "Open", tone: "tone-green" },
  { id: 5, name: "Entrepreneurship Workshop", type: "Workshop", date: "04 Feb 2027", venue: "Business School, Room 300", registered: 96, capacity: 120, price: "৳1,000", status: "Filling", tone: "tone-amber" },
  { id: 6, name: "Batch of 2016 Networking Night", type: "Networking", date: "19 Feb 2027", venue: "Riverside Hall", registered: 142, capacity: 300, price: "৳1,800", status: "Open", tone: "tone-green" },
  { id: 7, name: "Spring Convocation", type: "Convocation", date: "14 Mar 2027", venue: "Central Auditorium", registered: 0, capacity: 2000, price: "Free", status: "Draft", tone: "tone-blue" },
];

/* ---------- Donations ---------- */

export const CAMPAIGNS = [
  { id: 1, name: "Scholarship Endowment Fund", goal: 15000000, raised: 11400000, donors: 1240, tone: "tone-green", closes: "31 Dec 2026" },
  { id: 2, name: "New Research Wing", goal: 20000000, raised: 9200000, donors: 486, tone: "tone-blue", closes: "30 Jun 2027" },
  { id: 3, name: "Emergency Relief Fund", goal: 3000000, raised: 2840000, donors: 902, tone: "tone-rose", closes: "28 Feb 2027" },
  { id: 4, name: "Central Library Modernisation", goal: 8000000, raised: 3120000, donors: 318, tone: "tone-violet", closes: "31 Aug 2027" },
  { id: 5, name: "Sports Complex", goal: 12000000, raised: 2040000, donors: 268, tone: "tone-amber", closes: "31 Dec 2027" },
];

export const RECENT_DONATIONS = [
  { ref: "DON-2214", donor: "Tanvir Ahmed", campaign: "Scholarship Endowment", amount: "৳50,000", method: "Card", status: "Receipted", tone: "tone-green" },
  { ref: "DON-2213", donor: "Sadia Karim", campaign: "New Research Wing", amount: "৳2,00,000", method: "Bank Transfer", status: "Receipted", tone: "tone-green" },
  { ref: "DON-2212", donor: "Anonymous", campaign: "Emergency Relief", amount: "৳15,000", method: "Mobile Banking", status: "Cleared", tone: "tone-blue" },
  { ref: "DON-2211", donor: "Zahid Chowdhury", campaign: "New Research Wing", amount: "৳1,20,000", method: "Bank Transfer", status: "Receipt due", tone: "tone-rose" },
  { ref: "DON-2210", donor: "Farhana Islam", campaign: "Scholarship Endowment", amount: "$1,500", method: "International", status: "Cleared", tone: "tone-blue" },
  { ref: "DON-2209", donor: "Arif Mahmud", campaign: "Sports Complex", amount: "৳75,000", method: "Card", status: "Receipted", tone: "tone-green" },
];

export const DONOR_TIERS = [
  { tier: "Founder's Circle", threshold: "৳10L+", donors: 18, tone: "tone-violet" },
  { tier: "Patron", threshold: "৳5L – ৳10L", donors: 64, tone: "tone-teal" },
  { tier: "Benefactor", threshold: "৳1L – ৳5L", donors: 212, tone: "tone-blue" },
  { tier: "Supporter", threshold: "৳25K – ৳1L", donors: 840, tone: "tone-green" },
  { tier: "Friend", threshold: "Up to ৳25K", donors: 2080, tone: "tone-amber" },
];

/* ---------- Jobs ---------- */

export const JOBS = [
  { id: 1, title: "Senior Backend Engineer", company: "Brightpath Ltd.", logo: "BP", location: "Dhaka, Bangladesh", type: "Full-time", posted: "2h ago", applicants: 34, salary: "৳1.8L – ৳2.4L / mo", tags: ["Go", "PostgreSQL", "AWS"], status: "Open", tone: "tone-green" },
  { id: 2, title: "Data Analyst — Graduate Programme", company: "Meridian Bank", logo: "MB", location: "Singapore", type: "Full-time", posted: "1d ago", applicants: 128, salary: "SGD 4.5K / mo", tags: ["SQL", "Python", "Tableau"], status: "Open", tone: "tone-green" },
  { id: 3, title: "Product Design Intern", company: "Nimbus Cloud", logo: "NC", location: "Remote", type: "Internship", posted: "2d ago", applicants: 76, salary: "Stipend", tags: ["Figma", "UX Research"], status: "Open", tone: "tone-green" },
  { id: 4, title: "Structural Engineer", company: "Delta Infrastructure", logo: "DI", location: "Dubai, UAE", type: "Full-time", posted: "3d ago", applicants: 42, salary: "AED 18K / mo", tags: ["ETABS", "Concrete Design"], status: "Open", tone: "tone-green" },
  { id: 5, title: "Regulatory Affairs Associate", company: "Helix Therapeutics", logo: "HT", location: "Boston, USA", type: "Full-time", posted: "4d ago", applicants: 19, salary: "$78K / yr", tags: ["FDA", "Documentation"], status: "Closing soon", tone: "tone-amber" },
  { id: 6, title: "Legal Counsel — Corporate", company: "Chambers & Co.", logo: "CC", location: "Dhaka, Bangladesh", type: "Contract", posted: "5d ago", applicants: 11, salary: "Negotiable", tags: ["Contracts", "M&A"], status: "Open", tone: "tone-green" },
  { id: 7, title: "Site Reliability Engineer", company: "Northwind Labs", logo: "NL", location: "Toronto, Canada", type: "Full-time", posted: "1w ago", applicants: 88, salary: "CAD 120K / yr", tags: ["Kubernetes", "Terraform"], status: "Closing soon", tone: "tone-amber" },
  { id: 8, title: "Brand Strategy Intern", company: "Verde Retail", logo: "VR", location: "Dhaka, Bangladesh", type: "Internship", posted: "1w ago", applicants: 54, salary: "৳20K / mo", tags: ["Market Research"], status: "Filled", tone: "tone-rose" },
];

export const APPLICATION_PIPELINE = [
  { stage: "Applied", count: 4806, tone: "tone-blue" },
  { stage: "Screened", count: 1840, tone: "tone-teal" },
  { stage: "Interviewing", count: 612, tone: "tone-violet" },
  { stage: "Offered", count: 428, tone: "tone-amber" },
  { stage: "Hired", count: 386, tone: "tone-green" },
];

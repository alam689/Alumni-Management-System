/* Geography + reference lists for the alumni registration form.
   Districts cover all 64; upazilas cover the high-volume districts and the
   combobox allows a typed value everywhere else (`allowCustom`). */

export const DIVISIONS = [
  "Dhaka",
  "Chattogram",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Sylhet",
  "Rangpur",
  "Mymensingh",
];

export const DISTRICTS = {
  Dhaka: ["Dhaka", "Gazipur", "Kishoreganj", "Manikganj", "Munshiganj", "Narayanganj", "Narsingdi", "Tangail", "Faridpur", "Gopalganj", "Madaripur", "Rajbari", "Shariatpur"],
  Chattogram: ["Chattogram", "Cox's Bazar", "Bandarban", "Rangamati", "Khagrachhari", "Feni", "Lakshmipur", "Cumilla", "Noakhali", "Brahmanbaria", "Chandpur"],
  Rajshahi: ["Rajshahi", "Natore", "Naogaon", "Chapainawabganj", "Pabna", "Bogura", "Sirajganj", "Joypurhat"],
  Khulna: ["Khulna", "Bagerhat", "Satkhira", "Jashore", "Jhenaidah", "Magura", "Narail", "Kushtia", "Chuadanga", "Meherpur"],
  Barishal: ["Barishal", "Patuakhali", "Bhola", "Pirojpur", "Barguna", "Jhalokati"],
  Sylhet: ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"],
  Rangpur: ["Rangpur", "Dinajpur", "Gaibandha", "Kurigram", "Lalmonirhat", "Nilphamari", "Panchagarh", "Thakurgaon"],
  Mymensingh: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"],
};

export const UPAZILAS = {
  Dhaka: ["Dhamrai", "Dohar", "Keraniganj", "Nawabganj", "Savar", "Tejgaon", "Mirpur", "Mohammadpur", "Gulshan", "Dhanmondi"],
  Gazipur: ["Gazipur Sadar", "Kaliakair", "Kaliganj", "Kapasia", "Sreepur"],
  Narayanganj: ["Narayanganj Sadar", "Araihazar", "Bandar", "Rupganj", "Sonargaon"],
  Tangail: ["Tangail Sadar", "Basail", "Bhuapur", "Delduar", "Ghatail", "Gopalpur", "Kalihati", "Madhupur", "Mirzapur", "Nagarpur", "Sakhipur"],
  Chattogram: ["Chattogram Sadar", "Anwara", "Banshkhali", "Boalkhali", "Chandanaish", "Fatikchhari", "Hathazari", "Lohagara", "Mirsharai", "Patiya", "Rangunia", "Raozan", "Sandwip", "Satkania", "Sitakunda"],
  Cumilla: ["Cumilla Sadar", "Barura", "Brahmanpara", "Burichang", "Chandina", "Chauddagram", "Daudkandi", "Debidwar", "Homna", "Laksam", "Muradnagar", "Nangalkot"],
  "Cox's Bazar": ["Cox's Bazar Sadar", "Chakaria", "Kutubdia", "Maheshkhali", "Ramu", "Teknaf", "Ukhia", "Pekua"],
  Rajshahi: ["Rajshahi Sadar", "Bagha", "Bagmara", "Charghat", "Durgapur", "Godagari", "Mohanpur", "Paba", "Puthia", "Tanore"],
  Bogura: ["Bogura Sadar", "Adamdighi", "Dhunat", "Dhupchanchia", "Gabtali", "Kahaloo", "Nandigram", "Sariakandi", "Shajahanpur", "Sherpur", "Shibganj", "Sonatola"],
  Khulna: ["Khulna Sadar", "Batiaghata", "Dacope", "Dumuria", "Dighalia", "Koyra", "Paikgachha", "Phultala", "Rupsha", "Terokhada"],
  Jashore: ["Jashore Sadar", "Abhaynagar", "Bagherpara", "Chaugachha", "Jhikargachha", "Keshabpur", "Manirampur", "Sharsha"],
  Barishal: ["Barishal Sadar", "Agailjhara", "Babuganj", "Bakerganj", "Banaripara", "Gaurnadi", "Hizla", "Mehendiganj", "Muladi", "Wazirpur"],
  Sylhet: ["Sylhet Sadar", "Balaganj", "Beanibazar", "Bishwanath", "Companiganj", "Fenchuganj", "Golapganj", "Gowainghat", "Jaintiapur", "Kanaighat", "Zakiganj"],
  Moulvibazar: ["Moulvibazar Sadar", "Barlekha", "Juri", "Kamalganj", "Kulaura", "Rajnagar", "Sreemangal"],
  Rangpur: ["Rangpur Sadar", "Badarganj", "Gangachara", "Kaunia", "Mithapukur", "Pirgachha", "Pirganj", "Taraganj"],
  Dinajpur: ["Dinajpur Sadar", "Birampur", "Birganj", "Biral", "Bochaganj", "Chirirbandar", "Phulbari", "Ghoraghat", "Hakimpur", "Kaharole", "Khansama", "Nawabganj", "Parbatipur"],
  Mymensingh: ["Mymensingh Sadar", "Bhaluka", "Dhobaura", "Fulbaria", "Gaffargaon", "Gauripur", "Haluaghat", "Ishwarganj", "Muktagachha", "Nandail", "Phulpur", "Trishal"],
};

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export const GENDERS = ["Male", "Female", "Other", "Prefer not to say"];

/* ---------- Academic (from the doc's Alumni Database module) ---------- */

export const DEPARTMENTS = [
  "Computer Science & Engineering",
  "Electrical & Electronic Engineering",
  "Civil Engineering",
  "Mechanical Engineering",
  "Business Administration",
  "Economics",
  "Accounting & Finance",
  "Marketing",
  "Pharmacy",
  "Biochemistry",
  "Microbiology",
  "Law",
  "Architecture",
  "English",
  "Bangla",
  "Sociology",
  "Political Science",
  "Public Administration",
  "Statistics",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Environmental Science",
  "Journalism & Media Studies",
];

export const DEGREES = [
  "BSc Engineering",
  "MSc Engineering",
  "BBA",
  "MBA",
  "BSc",
  "MSc",
  "BA",
  "MA",
  "BSS",
  "MSS",
  "LLB",
  "LLM",
  "BArch",
  "BPharm",
  "MPharm",
  "MPhil",
  "PhD",
];

/* 1978 → 2026, newest first. */
export const PASSING_YEARS = Array.from({ length: 49 }, (_, i) => String(2026 - i));

export const OCCUPATIONS = [
  "Software Engineer",
  "Doctor",
  "Teacher",
  "Lecturer",
  "Professor",
  "Banker",
  "Accountant",
  "Lawyer",
  "Architect",
  "Civil Engineer",
  "Electrical Engineer",
  "Mechanical Engineer",
  "Pharmacist",
  "Researcher",
  "Data Scientist",
  "Product Manager",
  "Consultant",
  "Entrepreneur",
  "Government Officer",
  "NGO Professional",
  "Journalist",
  "Designer",
  "Student",
  "Homemaker",
  "Retired",
];

export const INDUSTRIES = [
  "Technology",
  "Finance",
  "Healthcare",
  "Education",
  "Construction",
  "Energy",
  "Legal",
  "Retail",
  "Manufacturing",
  "Telecommunications",
  "Public Sector",
  "Non-profit",
  "Media",
  "Agriculture",
  "Transport & Logistics",
];

export const EDUCATION_LEVELS = [
  "SSC",
  "HSC",
  "Diploma",
  "Bachelor's",
  "Master's",
  "MPhil",
  "PhD",
  "Post-doctorate",
];

export const MEMBERSHIP_TYPES = [
  "Free Membership",
  "Annual Membership",
  "Lifetime Membership",
  "Premium Membership",
];

// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Sourav",
  college: "Himachal Pradesh Technical University (HPTU)",
  degree: "B.Tech Computer Science & Engineering",
  batch: "2025 – 2029",
  location: "Himachal Pradesh, India",
  goal: "SDE roles at Google, Microsoft & Amazon",
  // TODO: replace with your real email — the old site used a placeholder.
  email: "golusourav72@gmail.com",
  github: "https://github.com/golusourav72-commits",
  linkedin: "https://linkedin.com/in/sourav-6564ab382",
  leetcode: "https://leetcode.com",
  resume: "/resume.pdf", // put resume.pdf inside /public
};

export const marquee = [
  "C++", "JavaScript", "Python", "React", "Next.js", "Node.js", "Express",
  "MongoDB", "Tailwind CSS", "REST APIs", "Git", "GitHub", "Azure", "AWS",
  "Linux", "DSA", "OOP", "DBMS",
];

export const learning = ["System Design", "TypeScript", "Docker"];

/* ---------- Featured project (shown with a live demo frame) ---------- */
export const featured = {
  title: "Signal",
  titleItalic: "Check",
  subtitle: "AI LinkedIn profile scorer",
  desc: "A full-stack diagnostic tool that scores LinkedIn profiles section by section with Gemini AI — headline, About, experience and skills — then matches them against real SDE job requirements (ATS keywords) and returns specific rewrite suggestions.",
  tech: ["Node.js", "Express", "Gemini API", "Vanilla JS"],
  github: "https://github.com/golusourav72-commits/Linkedin-Profile-Score-",
  demo: "https://linkedin-profile-analysis-mpnp.onrender.com",
  facts: [
    { k: "Status", v: "Live" },
    { k: "AI", v: "Gemini" },
    { k: "Stack", v: "Node + Express" },
  ],
};

/* ---------- Other projects (numbered rows) ---------- */
export const projects = [
  {
    title: "CLI To-Do App",
    subtitle: "C++ task manager",
    desc: "Command-line task manager with file persistence — add, complete, delete and list, with a clean terminal UI and priority flags.",
    tech: ["C++", "File I/O", "OOP", "CLI"],
    github: "https://github.com/golusourav72-commits",
  },
  {
    title: "This Portfolio",
    subtitle: "Next.js + Framer Motion",
    desc: "Rebuilt from vanilla HTML into a Next.js site with scroll-driven motion, a live project demo frame and a cursor spotlight.",
    tech: ["Next.js", "React", "Framer Motion"],
    github: "https://github.com/golusourav72-commits/Personal-Portfolio-Website",
  },
];

/* ---------- AWS Student Builder Group ---------- */
// TODO: add real specifics here (events hosted, members, topics) — the more
// concrete, the stronger this section looks.
export const aws = {
  org: "AWS Student Builder Group",
  role: "Student Builder Group Leader (SBGL)",
  points: [
    "Selected as a Student Builder Group Leader (SBGL) for the AWS Student Builder Group.",
    "Completed AWS Educate — Introduction to Generative AI (Jul 2026).",
  ],
  tags: ["Cloud", "Generative AI", "Community"],
};

/* ---------- Open source ---------- */
export const openSource = {
  program: "ECWoC 2027",
  line: "Contributing to open source through ECWoC 2027, as the first step of a longer roadmap.",
  roadmap: [
    { when: "Now", text: "ECWoC 2027 contributions" },
    { when: "2027", text: "Google Summer of Code (GSoC 2027)" },
    { when: "2027", text: "SDE internship at a top product company" },
  ],
};

/* ---------- Leadership & community ---------- */
export const roles = [
  { org: "GeeksforGeeks", role: "Campus Mantri, HPTU", note: "DSA, competitive programming and placement-prep workshops for peers.", date: "Ongoing" },
  { org: "Techfest, IIT Bombay", role: "Campus Ambassador — Publicity", note: "Publicity domain.", date: "Ongoing" },
  { org: "Internshala", role: "Student Partner", note: "Campus outreach, resume and career sessions.", date: "Jan – Feb 2026" },
]

export const education = [
  { school: "Himachal Pradesh Technical University", detail: "B.Tech, Computer Science and Engineering", date: "2025 – 2029" },
  { school: "HP Board of School Education", detail: "Class +2 · 92.4%", date: "2023 – 2024" },
];

export const certifications = [
  { title: "AWS Educate — Introduction to Generative AI", issuer: "Amazon Web Services", date: "Jul 2026" },
  { title: "MongoDB Overview: Core Concepts and Architecture", issuer: "MongoDB", date: "Jul 2026" },
  { title: "Git & GitHub Essentials Workshop", issuer: "Campus Unite", date: "Jul 2026" },
  { title: "Google Cloud Generative AI Studio", issuer: "Google", date: "Jan 2026" },
  { title: "60+ WPM Typing Speed Certification", issuer: "Typing.com", date: "May 2026" },
];

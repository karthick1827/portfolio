// Single source of truth for resume + portfolio content.
// Everything here is verified against Karthick's actual certificates,
// GitHub repos, and stated employment — no fabricated metrics.

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  frontend?: string[];
  backend?: string[];
  tech?: string[];
  github: string | null;
  live: string | null;
  featured: boolean;
  period?: string;
  patent?: boolean;
}

export const personal = {
  name: "Karthick N",
  role: "Full Stack Developer",
  email: "nkarthick1827@gmail.com",
  phone: "+91 6369559824",
  location: "Chennai, India",
  linkedin: "https://linkedin.com/in/karthick1827",
  linkedinLabel: "linkedin.com/in/karthick1827",
  github: "https://github.com/karthick1827",
  githubLabel: "github.com/karthick1827",
  titles: [
    "Full Stack Developer",
    "Software Engineer Trainee",
    "React & Next.js Developer",
    "Problem Solver",
  ],
  summary:
    "Full Stack Developer Trainee at ACL Digital, building web applications across the React/Next.js and Node.js stack. Comfortable across relational and NoSQL databases (PostgreSQL, Oracle SQL, MongoDB, NeonDB), with a foundation in data analytics and cloud fundamentals. Co-inventor on a filed Indian patent for a smart IoT umbrella. Learning fast, shipping real projects, and looking to grow as a full-stack engineer.",
};

export const experience = [
  {
    company: "ACL Digital",
    location: "Chennai, India",
    role: "Software Engineer Trainee — Full Stack Developer",
    start: "March 2026",
    end: "Present",
    bullets: [
      "Working as a Full Stack Developer Trainee, building web application features using React, Next.js and TypeScript on the frontend and Node.js/Express on the backend.",
      "Building and consuming RESTful APIs, and working across relational and NoSQL databases including PostgreSQL, Oracle SQL, MongoDB and NeonDB.",
      "Applying state management patterns (Redux, Zustand, Context API) and Tailwind CSS to build responsive, production-grade UI.",
      "Collaborating with cross-functional engineering teams following agile practices to deliver features end-to-end.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Oracle SQL", "MongoDB", "NeonDB", "Redux", "Zustand", "Tailwind CSS"],
    current: true,
    note: "Bullet points use general trainee responsibilities — swap in your specific project/feature names for maximum impact.",
  },
  {
    company: "Brandwaves",
    location: "Chennai, India",
    role: "Software Manual Testing Intern",
    start: "June 2024",
    end: "September 2024",
    bullets: [
      "Completed a 12-week Manual Testing internship, gaining hands-on experience in test case design, execution, and bug reporting.",
      "Collaborated with the QA team to perform functional and regression testing, ensuring software quality and reliability.",
    ],
    tech: ["Manual Testing", "Functional Testing", "Regression Testing"],
    current: false,
  },
];

export const projects: Project[] = [
  {
    slug: "gradient-nexus",
    name: "Gradient Nexus",
    tagline: "Centralized platform to monitor & control smart HVAC units across properties",
    description:
      "A full-stack web platform for property managers and building owners to onboard, organize, and control Gradient smart climate (HVAC/heat pump) units across properties, buildings, and zones — with dashboards, usage/alarm views, and centralized temperature policy control.",
    highlights: [
      "Auth (login/register) with JWT + bcrypt password hashing",
      "Full CRUD for Properties, Buildings, Zones and Units, plus a guided unit-configuration flow",
      "Dashboard, Usage and Alarms views built with Recharts",
      "Dark mode and account/profile management",
    ],
    frontend: ["React 19", "React Router", "Recharts", "Vite"],
    backend: ["Node.js", "Express 5", "better-sqlite3", "JWT", "bcrypt"],
    github: "https://github.com/karthick1827/gradient-nexus",
    live: null,
    featured: true,
  },
  {
    slug: "smart-umbrella",
    name: "Smart Umbrella",
    tagline: "IoT umbrella with automatic open/close and safety lighting — patent filed",
    description:
      "A smart umbrella with automatic open/close functionality via button controls. Integrated a UV-ray protective sheet, LED lighting and radium-coated borders for improved night visibility and user safety, with a built-in fan for added comfort.",
    highlights: [
      "Automatic open/close mechanism for ease of use in all weather conditions",
      "UV-protective sheet and radium-coated borders for sun protection and night visibility",
      "Integrated LED lighting and built-in fan with remote-controlled intensity/speed",
      "Indian Patent Application No. 202541018433 A filed for the design (Mar 2025)",
    ],
    frontend: [],
    backend: [],
    tech: ["Embedded Systems", "IoT", "Hardware Prototyping"],
    github: null,
    live: null,
    featured: true,
    period: "December 2024 – February 2025",
    patent: true,
  },
  {
    slug: "hospital-sanitizer-robot",
    name: "Hospital Sanitizer Robot",
    tagline: "Autonomous robot for contactless hospital disinfection",
    description:
      "Designed and developed a hospital sanitizer robot with autonomous navigation to disinfect medical areas using UV light and sanitizer spray, aimed at reducing infection risk through contactless, automated sanitization.",
    highlights: [
      "Autonomous navigation for coverage of medical areas",
      "UV light + sanitizer spray dual disinfection method",
      "Built as a final-year academic engineering project",
    ],
    frontend: [],
    backend: [],
    tech: ["Robotics", "Embedded Systems", "Automation"],
    github: null,
    live: null,
    featured: false,
    period: "March 2024 – May 2024",
  },
];

export const patent = {
  title: "Multi Purpose Umbrella",
  applicationNo: "202541018433 A",
  filed: "March 3, 2025",
  published: "March 21, 2025",
  applicant: "Saveetha Institute of Medical and Technical Sciences",
  inventors: ["N. Karthick", "E. Mathivanan", "Dr. Cyril Robinson Azariah J.", "Dr. Ramya Mohan"],
  abstract:
    "A smart umbrella equipped with integrated LED lighting and a built-in fan, offering improved visibility in low light, a cooling breeze in hot weather, and remote control over light intensity and fan speed.",
};

export const education = [
  {
    school: "Saveetha School of Engineering, Chennai",
    credential: "Bachelor of Information Technology",
    detail: "CGPA: 8.3",
    start: "2021",
    end: "2025",
  },
  {
    school: "Jawahar Higher Secondary School, Chennai",
    credential: "HSC (12th)",
    detail: "Percentage: 82.6%",
    start: "2021",
    end: "2021",
  },
  {
    school: "Jawahar Vidyalaya S S School, Chennai",
    credential: "SSLC (10th)",
    detail: "Percentage: 74.8%",
    start: "2019",
    end: "2019",
  },
];

export const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "Tailwind CSS", "React", "Next.js", "Redux", "Zustand", "Context API"],
  Backend: ["Node.js", "Express.js"],
  Databases: ["PostgreSQL", "Oracle SQL", "MongoDB", "NeonDB", "MySQL"],
  "Data & Cloud": ["Python (Fundamentals)", "Power BI", "Tableau", "Excel", "AWS Cloud Fundamentals"],
  Tools: ["Git", "GitHub", "Manual/Software Testing"],
};

export const certifications = [
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle University",
    date: "July 24, 2025",
    detail: "Exam 1Z0-1127-25 — Scored 90% (passing 68%)",
    image: "/certificates/oracle-certificate.jpg",
    verify: null,
  },
  {
    name: "Google Data Analytics Capstone: Complete a Case Study",
    issuer: "Coursera (Google)",
    date: "January 28, 2025",
    detail: null,
    image: "/certificates/coursera-data-analytics.pdf",
    verify: "https://coursera.org/verify/M6FI6YVRRRBX",
  },
  {
    name: "Introduction to IoT",
    issuer: "NPTEL — IIT Kharagpur (Elite)",
    date: "Jan – Apr 2025",
    detail: "Consolidated score: 76%",
    image: "/certificates/iot-certificate.jpg",
    verify: null,
  },
  {
    name: "Principles of Management",
    issuer: "NPTEL — IIT Roorkee",
    date: "Jan – Apr 2025",
    detail: "Consolidated score: 53%",
    image: "/certificates/pom-certificate.jpg",
    verify: null,
  },
  {
    name: "Data Analytics and Visualization Job Simulation",
    issuer: "Accenture North America (via Forage)",
    date: "August 26, 2024",
    detail: null,
    image: "/certificates/accenture-data-analytics.jpg",
    verify: null,
  },
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training and Certification",
    date: "August 26, 2024",
    detail: null,
    image: "/certificates/cloud-certificate.jpg",
    verify: null,
  },
  {
    name: "Data Science Foundations",
    issuer: "Great Learning Academy",
    date: "August 2024",
    detail: null,
    image: "/certificates/data-science-certificate.jpg",
    verify: null,
  },
  {
    name: "Mastering JavaScript and jQuery: Beginners to Advanced",
    issuer: "Udemy — Sara Academy",
    date: "August 8, 2024",
    detail: "4.5 hours",
    image: "/certificates/javascript-certificate.jpg",
    verify: null,
  },
  {
    name: "Software Testing Certification",
    issuer: "Brandwaves",
    date: "August 13, 2024",
    detail: "12-week Manual Testing internship",
    image: "/certificates/internship-certificate.jpg",
    verify: null,
  },
];

export const achievements = [
  {
    title: "Indian Patent Application Filed",
    detail: "\"Multi Purpose Umbrella\" — Application No. 202541018433 A, filed March 2025, published March 2025. Co-inventor alongside academic mentors at Saveetha Institute of Medical and Technical Sciences.",
  },
];

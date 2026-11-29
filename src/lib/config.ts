import type { EducationItem, ExperienceItem, Project } from "./types";

export const PROFILE = {
  name: "Rahmad Maulidi Amri",
  alternateName: "Rahmad Amri",
  role: "Full-Stack Developer",
  location: "Jakarta, Indonesia",
  email: "rahmadamri3@gmail.com",
  phone: "+628195696302",
  github: "https://github.com/RahmadAmri",
  linkedin: "https://www.linkedin.com/in/rahmad-amri",
  summary:
    "I’m a full-stack JavaScript developer based in Jakarta, Indonesia, with 1+ year of experience building web applications with React, Next.js, Node.js, and PostgreSQL.",
};

export const PROJECTS: Project[] = [
  {
    id: "padeltix",
    title: "Padeltix",
    category: "Full-stack",
    period: "Jul 2026 – Oct 2026",
    description:
      "A padel tournament platform for players and organizers, from team registration to the final score.",
    highlights: [
      "Built responsive player and organizer dashboards with Next.js, TypeScript, and Tailwind CSS, backed by Node.js and Express REST APIs.",
      "Implemented team registration, partner invitations, and eligibility checks with PostgreSQL and Sequelize. Transactions enforce tournament capacity.",
      "Developed round-robin and knockout brackets, group standings, qualifier progression, court scheduling, and match score tracking.",
      "Protected APIs with JWT, role-based access, and tournament ownership checks. Integrated Tripay for QRIS, e-wallets, and virtual accounts, with signed callback validation, payment-status reconciliation, and support for manual transfers.",
    ],
    links: [{ label: "Visit website", url: "https://padeltix.id/" }],
    tags: ["Next.js", "PostgreSQL", "Express", "Tripay"],
  },
  {
    id: "hebronstar",
    title: "Hebronstar",
    category: "Frontend",
    period: "Jan 2026 – Present",
    credit: "Frontend Developer · Client project via FaoTech",
    description:
      "A six-language corporate website and editorial dashboard for a strategy consulting company.",
    highlights: [
      "Built responsive React, TypeScript, and Tailwind CSS pages and an admin dashboard with six-language support using i18next and localized routing.",
      "Developed multilingual industry and service page editing, article and webinar workflows, rich-text editing, image and PDF uploads, job vacancy management, and applicant status updates.",
      "Integrated REST APIs with Axios and TanStack Query for caching, filtering, pagination, and data updates. Added token-based admin login and role-based route access.",
    ],
    links: [{ label: "Visit website", url: "https://hebronstar.com/" }],
    tags: ["React", "TypeScript", "i18next", "TanStack Query"],
  },
  {
    id: "faotour",
    title: "FaoTour",
    category: "Full-stack",
    period: "Oct 2025",
    description:
      "Trip and passport management with AI-powered data extraction and cloud storage.",
    highlights: [
      "Integrated the Gemini API for passport OCR to extract structured data from passport images.",
      "Used sharp for image compression and AWS S3 for storage, with MD5 caching. Developed Excel and CSV exports with automated ZIP archives.",
      "Built mobile-first Next.js and TypeScript interfaces backed by PostgreSQL. Secured user access with JWT authentication and bcrypt password hashing.",
    ],
    links: [
      {
        label: "View project file",
        url: "https://drive.google.com/file/d/1NRNWnFc4Y7rIjCFPT89mAVhV_JamkC5P/view?usp=drive_link",
      },
    ],
    tags: ["Next.js", "Gemini API", "AWS S3", "PostgreSQL"],
  },
  {
    id: "reddit",
    title: "Reddit",
    category: "Mobile",
    period: "Jun 2025",
    description:
      "A mobile social app for sharing posts, commenting, liking, and following other users.",
    highlights: [
      "Built a React Native and Expo social app with posts, comments, likes, and user following.",
      "Implemented GraphQL APIs, JWT sessions, MongoDB storage, and Redis caching, with Apollo Client integration.",
    ],
    links: [
      {
        label: "View project file",
        url: "https://drive.google.com/file/d/1s6t_5jH03bBPX0STOAG9FIwL8M3BrtTI/view?usp=drive_link",
      },
      { label: "Source code", url: "https://github.com/RahmadAmri/Reddit" },
    ],
    image: "Reddit.png",
    tags: ["React Native", "GraphQL", "MongoDB", "Redis"],
  },
  {
    id: "foxquiz",
    title: "FoxQuiz",
    category: "Full-stack",
    period: "May 2025",
    description:
      "A real-time multiplayer quiz with AI-generated questions and synchronized scoring.",
    highlights: [
      "Built a Socket.IO multiplayer quiz with room codes, host controls, synchronized game state, messaging, and automatic reconnection.",
      "Integrated the Gemini API to generate and validate questions across seven categories. Implemented timed scoring with PostgreSQL and Sequelize persistence.",
    ],
    links: [
      {
        label: "View project file",
        url: "https://drive.google.com/file/d/1fLCfhT3Nmffa3fHdtSXhamUakj0a5I7z/view?usp=drive_link",
      },
      { label: "Visit website", url: "https://gp-dio.web.app/" },
    ],
    image: "FoxQuiz.png",
    tags: ["Socket.IO", "Gemini API", "PostgreSQL", "Sequelize"],
  },
];

export const SKILLS = [
  {
    label: "Programming languages",
    skill: ["JavaScript", "TypeScript", "SQL"],
  },
  {
    label: "Frontend",
    skill: [
      "React",
      "Next.js",
      "React Native",
      "Redux Toolkit",
      "React Context API",
      "Tailwind CSS",
      "shadcn/ui",
      "i18next",
      "Axios",
      "TanStack Query",
      "Apollo Client",
      "HTML",
      "CSS",
    ],
  },
  {
    label: "Backend & APIs",
    skill: [
      "Node.js",
      "Express",
      "REST APIs",
      "GraphQL",
      "Apollo Server",
      "Socket.IO",
      "Multer",
      "sharp",
    ],
  },
  {
    label: "Databases & ORM",
    skill: [
      "PostgreSQL",
      "MongoDB",
      "Sequelize",
      "Prisma",
      "Redis",
      "IndexedDB",
      "Supabase",
    ],
  },
  { label: "Authentication & security", skill: ["JWT", "OAuth 2.0", "bcrypt"] },
  {
    label: "Cloud & integrations",
    skill: ["AWS (EC2, S3)", "Vercel", "Cloudinary", "Tripay", "Gemini API"],
  },
  { label: "Tools", skill: ["GitHub", "Postman", "Jira"] },
  {
    label: "Languages",
    skill: [
      "Indonesian (Native)",
      "English (Fluent)",
      "Russian (Professional Working Proficiency)",
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "Frontend Developer (React)",
    link: "https://www.hackerrank.com/certificates/48a6aa289176",
  },
  {
    title: "JavaScript (Intermediate)",
    link: "https://www.hackerrank.com/certificates/1bc2e98c0cc3",
  },
  {
    title: "SQL (Intermediate)",
    link: "https://www.hackerrank.com/certificates/a0dbbb4da1f1",
  },
];

export const EDUCATIONS: EducationItem[] = [
  {
    school: "Hacktiv8",
    program: "Full Stack JavaScript Immersive Program",
    location: "Jakarta, Indonesia",
    start: "Jan 2025",
    end: "Jul 2025",
    logo: "Hacktiv8.png",
    link: "https://hacktiv8.com",
    transcript:
      "https://job-portal-manual.s3.us-east-1.amazonaws.com/Transcript+-+HCK-83+-+2025+-+Rahmad+Maulidi+Amri.pdf",
  },
  {
    school: "Kazan Aviation Institute",
    program: "Bachelor of Aircraft Engineering",
    location: "Kazan, Russia",
    start: "Sep 2020",
    end: "Aug 2024",
    logo: "kai.png",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Frontend Developer",
    type: "Contract",
    company: "AIG Nusa Hub",
    location: "Bogor, Indonesia",
    start: "Dec 2025",
    end: "Jun 2026",
    bullets: [
      "Built a React and TypeScript POS with a product catalog, Redux Toolkit cart, and cash, QRIS, and credit payment flows, including validation and change calculation.",
      "Implemented offline cashier, stock, and order workflows with IndexedDB, queued REST API sync, sequential processing, per-item error handling, and retries on reconnection.",
      "Created Next.js receipt pages with html2canvas PNG export and WhatsApp sharing, and translated Figma designs into mobile-first Tailwind CSS interfaces.",
    ],
    logo: "AIGNusaHubLogo.png",
    link: "https://aignusahub.com/",
  },
  {
    role: "Full-Stack Developer",
    type: "Freelance",
    company: "PT Laa Tansa Konsulindo",
    location: "Jakarta Selatan, Indonesia",
    start: "Sep 2025",
    end: "Dec 2025",
    bullets: [
      "Built a six-step member registration form with Next.js, TypeScript, and Tailwind CSS, including validation, local draft persistence, and image and PDF uploads.",
      "Developed Node.js and Express REST APIs with PostgreSQL and Sequelize, JWT admin authentication, and a searchable, paginated member dashboard.",
      "Created a searchable public flipbook and PDFKit directory exports, and automated business card PDFs and birthday banners in PNG and JPEG from member data.",
    ],
    logo: "Latako-logo.jpg",
    link: "https://latako.id/",
    project: {
      title: "HIPMI Jakarta Selatan – E-book Jaksel Networth",
      url: "https://ebooknetworth.com/",
    },
  },
  {
    role: "Frontend Developer",
    type: "Freelance",
    company: "FaoTech",
    location: "Kazan, Russia",
    start: "Jul 2024",
    end: "Jan 2025",
    bullets: [
      "Built responsive Next.js 15 applications and admin panels with TypeScript and Tailwind CSS, collaborating with UI/UX designers.",
      "Integrated REST APIs and CRUD workflows with backend developers, transformed API data for UI display, and added loading feedback.",
      "Implemented Redux Toolkit state management, login, registration, and password recovery with JWT, bcrypt, and PostgreSQL. Integrated EmailJS.",
      "Added multilingual support and optimized key content pages for SEO.",
    ],
    logo: "FaoTech.png",
    link: "https://faotech.dev/",
  },
];

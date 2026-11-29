export type EducationItem = {
  school: string;
  program: string;
  location: string;
  start: string;
  end: string;
  logo: string;
  link?: string;
  transcript?: string;
};

export type ExperienceItem = {
  role: string;
  type: string;
  company: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  logo: string;
  link: string;
  project?: { title: string; url: string };
};

export type Project = {
  id: string;
  title: string;
  category: "Full-stack" | "Frontend" | "Mobile";
  period: string;
  description: string;
  credit?: string;
  highlights: string[];
  links: { label: string; url: string }[];
  image?: string;
  tags: string[];
};

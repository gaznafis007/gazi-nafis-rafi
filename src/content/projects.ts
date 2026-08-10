export type Project = {
  title: string;
  description: string;
  link: string;
  github: string;
  color: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "HealthBridge",
    description:
      "A healthcare super-app connecting patients to pharmacy, lab tests, appointments, telehealth, and emergency services through one trusted digital platform",
    link: "https://health-bridge-frontend-seven.vercel.app/",
    github: "https://github.com/gaznafis007/health-bridge-frontend",
    color: "#0ea5e9",
    tags: ["React", "Next.js", "Tailwind CSS", "Shadcn", "Supabase", "Next Auth", "JWT", "Redis", "PostgreSQL", "Nest.js", "Prisma"],
  },
  {
    title: "Ashroy",
    description:
      "A non-profit organization connection platform fostering meaningful relationships and community engagement.",
    link: "https://ashroy-coonect.vercel.app/",
    github: "https://github.com/gaznafis007/ashroy-coonect",
    color: "#F59E0B",
    tags: ["React", "Next.js", "Tailwind CSS", "Shadcn", "MongoDB", "Next Auth"],
  },
  {
    title: "Kormik",
    description:
      "An advanced job search and career platform with intelligent job matching.",
    link: "https://kormik-dfdd3.web.app/",
    github: "https://github.com/gaznafis007/kormik",
    color: "#f43f5e",
    tags: ["React.js", "Tailwind CSS", "Express.js", "MongoDB", "Firebase"],
  },
  {
    title: "Resumake",
    description:
      "A modern resume builder application with intuitive design and customizable templates.",
    link: "https://resumake-nu.vercel.app/",
    github: "https://github.com/gaznafis007/resumake",
    color: "#a855f7",
    tags: ["Next.js", "Tailwind CSS", "NextAuth", "Redux"],
  },
  {
    title: "Peon",
    description:
      "An e-bookshop and book review web app where users can post reviews and purchase books.",
    link: "https://peon-bookshop-client.web.app/",
    github: "https://github.com/gaznafis007/peon-bookshop-client",
    color: "#3B82F6",
    tags: ["React.js", "Tailwind CSS", "DaisyUI", "Express.js", "MongoDB", "Firebase"],
  },
  {
    title: "GMB Akash",
    description:
      "A photography event website where users can purchase photography events and leave comments.",
    link: "https://gmb-client.web.app/",
    github: "https://github.com/gaznafis007/gmb-client",
    color: "#10B981",
    tags: ["React.js", "Tailwind CSS", "Express.js", "MongoDB", "Firebase", "DaisyUI"],
  },
];

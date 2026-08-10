export type Experience = {
  company: string;
  location: string;
  position: string;
  jobType: string;
  duration: string;
  /** Short label for the journey rail, e.g. "2024 → now" */
  span: string;
  /** Branch name used in the git-journey UI */
  branch: string;
  /** Inclusive start month, YYYY-MM */
  start: string;
  /** Inclusive end month, YYYY-MM. `null` means still going. */
  end: string | null;
  /** Palette slot for the timeline heatmap */
  tone: "green" | "cyan" | "amber";
  /** Icon keys from components/skills/skill-icon.tsx */
  stack: string[];
  responsibilities: string[];
  projects: string[];
};

export const experiences: Experience[] = [
  {
    company: "Appify Devs",
    location: "Dhaka, Bangladesh",
    position: "Software Engineer",
    jobType: "Remote",
    duration: "Dec 2024 - Present",
    span: "2024 → now",
    branch: "main",
    start: "2024-12",
    end: null,
    tone: "green",
    stack: ["nextjs", "nestjs", "redis", "react", "mongodb", "openai", "typescript", "redis", "claude", "gemini", "aws", "cloudflare"],
    responsibilities: [
      "Developing client frontends and their interactive dashboards.",
      "Contributing to both frontend and backend systems.",
      "Tech stack: Next.js, Redux, Nest.js REST API, AI APIs, MySQL, MongoDB, SSLCommerz.",
    ],
    projects: [
      "Built multiple AI-powered products.",
      "Created echogpt.live — an AI platform where users can use an LLM and buy other LLMs as subscriptions.",
      "Developed archxin.com — a responsive end-to-end web application with SSLCommerz and bKash payment integration.",
      "Created an interactive industrial-grade admin dashboard template.",
      "Contributed to admin dashboards for several clients.",
    ],
  },
  {
    company: "Boom Software UK",
    location: "Buckinghamshire, UK",
    position: "Frontend Developer",
    jobType: "Remote",
    duration: "May 2024 - Nov 2024",
    span: "2024",
    branch: "feat/mobile",
    start: "2024-05",
    end: "2024-11",
    tone: "cyan",
    stack: ["react", "reactnative", "firebase", "javascript", "redux"],
    responsibilities: [
      "Led the frontend development with team members.",
      "Worked on web and mobile application development.",
      "Tech stack: React.js, React Native, Expo, Firebase, REST API.",
    ],
    projects: [
      "Developed responsive web applications with React.js.",
      "Built cross-platform mobile apps using React Native and Expo.",
      "Implemented real-time features with Firebase.",
    ],
  },
  {
    company: "AAK Tele Science Inc",
    location: "California, USA",
    position: "Jr. Frontend Developer",
    jobType: "Remote",
    duration: "Feb 2023 - April 2024",
    span: "2023 → 2024",
    branch: "init/mvp",
    start: "2023-02",
    end: "2024-04",
    tone: "amber",
    stack: ["react", "typescript", "tanstack", "firebase"],
    responsibilities: [
      "Worked closely with UI/UX developers.",
      "Built the frontend of the MVP.",
      "Tech stack: React.js, TypeScript, Axios, TanStack Query, Redux, JWT, Firebase.",
    ],
    projects: [
      "Built MVP frontend with React.js and TypeScript.",
      "Implemented state management with Redux.",
      "Integrated REST APIs using Axios and TanStack Query.",
    ],
  },
];

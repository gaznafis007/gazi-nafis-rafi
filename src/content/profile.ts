export type NavItem = {
  name: string;
  href: string;
  /** Section element id used for scroll-spy */
  id: string;
  /** Terminal-style command shown on hover */
  cmd: string;
};

export type SocialLink = {
  name: string;
  href: string;
  label: string;
};

export type Profile = {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  about: string[];
  socials: SocialLink[];
};

export const navItems: NavItem[] = [
  { name: "home", href: "#home", id: "home", cmd: "cd ~" },
  { name: "about", href: "#about", id: "about", cmd: "cat about.md" },
  {
    name: "experience",
    href: "#experience",
    id: "experience",
    cmd: "git log --work",
  },
  { name: "skills", href: "#skills", id: "skills", cmd: "ls ./stack" },
  { name: "projects", href: "#projects", id: "projects", cmd: "ls ./builds" },
  { name: "contact", href: "#contact", id: "contact", cmd: "./connect.sh" },
];

export const profile: Profile = {
  name: "Gazi Nafis Rafi",
  title: "Full-Stack Developer",
  tagline:
    "I build fast, resilient web products — typed end to end, AI-assisted, and shipped without the bloat.",
  email: "gazinafisrafi.gnr@gmail.com",
  phone: "+880 (177) 819-9178",
  location: "Chittagong, Bangladesh",
  github: "https://github.com/gaznafis007",
  linkedin: "https://www.linkedin.com/in/gazi-nafis-4712771a4/",
  resumeUrl:
    "https://drive.google.com/file/d/1YCE7mnIKboX4Pq-fgQhmqoH5Ov6eEWZ3/view?usp=drive_link",
  about: [
    "I'm a full-stack developer who lives in the terminal. Most of my work sits on top of TypeScript, Next.js, Node and Postgres — interfaces that feel instant, and APIs that hold up when traffic arrives.",
    "Lately I've been building LLM-backed features for production: retrieval pipelines over vector stores, agentic tooling, and streaming interfaces with the Vercel AI SDK. Claude Code and Cursor are part of my daily loop, not a novelty.",
    "I care about the unglamorous parts — types that catch real bugs, caching that actually helps, and motion that guides instead of distracts.",
  ],
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/gaznafis007",
      label: "GitHub profile",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/gazi-nafis-4712771a4/",
      label: "LinkedIn profile",
    },
  ],
};

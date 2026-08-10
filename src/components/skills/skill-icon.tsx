import type { ComponentType, SVGProps } from "react";
import {
  Binary,
  Boxes,
  Code2,
  Database,
  Network,
  Plug,
  Sparkles,
  TestTube2,
} from "lucide-react";
import {
  SiAnthropic,
  SiClaudecode,
  SiCloudflare,
  SiCursor,
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFramer,
  SiGithub,
  SiGooglegemini,
  SiGraphql,
  SiGreensock,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiReactquery,
  SiRedis,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTrpc,
  SiTypescript,
  SiVercel,
  SiVitest,
} from "react-icons/si";
import { BiLogoAws } from "react-icons/bi";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

/**
 * Icon lookup for the stack. Brands come from Simple Icons; anything without
 * an official mark (RAG, MCP, embeddings, Pinecone) falls back to a lucide
 * glyph that reads as the concept rather than the product.
 */
const REGISTRY: Record<string, IconComponent> = {
  anthropic: SiAnthropic,
  aws: BiLogoAws,
  claude: SiClaudecode,
  cloudflare: SiCloudflare,
  cursor: SiCursor,
  docker: SiDocker,
  drizzle: SiDrizzle,
  embeddings: Binary,
  express: SiExpress,
  figma: SiFigma,
  firebase: SiFirebase,
  gemini: SiGooglegemini,
  github: SiGithub,
  graphql: SiGraphql,
  gsap: SiGreensock,
  javascript: SiJavascript,
  langchain: SiLangchain,
  mcp: Plug,
  mongodb: SiMongodb,
  motion: SiFramer,
  nestjs: SiNestjs,
  nextjs: SiNextdotjs,
  node: SiNodedotjs,
  openai: Sparkles,
  pgvector: SiPostgresql,
  pinecone: Boxes,
  playwright: TestTube2,
  postgres: SiPostgresql,
  postman: SiPostman,
  prisma: SiPrisma,
  python: SiPython,
  qdrant: Boxes,
  rag: Network,
  react: SiReact,
  reactnative: SiReact,
  redis: SiRedis,
  shadcn: SiShadcnui,
  sql: Database,
  supabase: SiSupabase,
  tailwind: SiTailwindcss,
  tanstack: SiReactquery,
  threejs: SiThreedotjs,
  trpc: SiTrpc,
  typescript: SiTypescript,
  vercel: SiVercel,
  vitest: SiVitest,
  vscode: Code2,
  zustand: Boxes,
};

/** Free-text tech tags (from project data) mapped onto registry keys. */
const TAG_ALIASES: Record<string, string> = {
  "react.js": "react",
  reactjs: "react",
  "react native": "reactnative",
  "next.js": "nextjs",
  "next auth": "nextjs",
  nextauth: "nextjs",
  "tailwind css": "tailwind",
  tailwindcss: "tailwind",
  "shadcn/ui": "shadcn",
  "express.js": "express",
  "node.js": "node",
  nodejs: "node",
  "nest.js": "nestjs",
  postgresql: "postgres",
  postgres: "postgres",
  "rest api": "graphql",
  "chart.js": "javascript",
  aws: "aws",
  cloudflare: "cloudflare",
  jwt: "sql",
  redux: "react",
  "framer motion": "motion",
  "three.js": "threejs",
};

export function iconKeyForTag(tag: string) {
  const key = tag.toLowerCase().trim();
  return TAG_ALIASES[key] ?? key.replace(/[\s.]/g, "");
}

export function SkillIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = REGISTRY[name] ?? Boxes;
  return <Icon className={className} aria-hidden="true" />;
}

export type SkillCategory =
  | "AI & LLM"
  | "Frontend"
  | "Backend"
  | "Data & Infra"
  | "Languages"
  | "Tools";

/**
 * Qualitative depth instead of a made-up percentage. "daily" is what I reach
 * for without thinking, "fluent" is shipped repeatedly, "working" is real but
 * occasional use.
 */
export type SkillDepth = "daily" | "fluent" | "working";

export type Skill = {
  name: string;
  category: SkillCategory;
  depth: SkillDepth;
  /** Key into the icon registry in components/skills/skill-icon.tsx */
  icon: string;
  /** One-line note shown on hover / focus */
  note: string;
  /** Included in the 3D constellation */
  featured?: boolean;
};

export const skillCategories: SkillCategory[] = [
  "AI & LLM",
  "Frontend",
  "Backend",
  "Data & Infra",
  "Languages",
  "Tools",
];

export const depthMeta: Record<
  SkillDepth,
  { label: string; bars: number; className: string }
> = {
  daily: { label: "daily driver", bars: 3, className: "text-term-green" },
  fluent: { label: "fluent", bars: 2, className: "text-term-cyan" },
  working: { label: "working", bars: 1, className: "text-term-amber" },
};

export const skills: Skill[] = [
  // ---------- AI & LLM ----------
  {
    name: "Claude Code",
    category: "AI & LLM",
    depth: "daily",
    icon: "claude",
    note: "Agentic refactors and multi-file changes in the terminal",
    featured: true,
  },
  {
    name: "Cursor",
    category: "AI & LLM",
    depth: "daily",
    icon: "cursor",
    note: "Primary editor — composer, rules and background agents",
    featured: true,
  },
  {
    name: "Vercel AI SDK",
    category: "AI & LLM",
    depth: "daily",
    icon: "vercel",
    note: "Streaming UIs, tool calling and structured output",
    featured: true,
  },
  {
    name: "OpenAI API",
    category: "AI & LLM",
    depth: "fluent",
    icon: "openai",
    note: "Chat, embeddings and function calling in production",
    featured: true,
  },
  {
    name: "Anthropic API",
    category: "AI & LLM",
    depth: "fluent",
    icon: "anthropic",
    note: "Long-context reasoning and tool-use pipelines",
  },
  {
    name: "LangChain",
    category: "AI & LLM",
    depth: "fluent",
    icon: "langchain",
    note: "Chains, retrievers and agent orchestration",
    featured: true,
  },
  {
    name: "RAG Pipelines",
    category: "AI & LLM",
    depth: "fluent",
    icon: "rag",
    note: "Chunking, hybrid search and reranking that actually retrieves",
    featured: true,
  },
  {
    name: "MCP",
    category: "AI & LLM",
    depth: "working",
    icon: "mcp",
    note: "Model Context Protocol servers for custom agent tools",
  },
  {
    name: "Embeddings",
    category: "AI & LLM",
    depth: "fluent",
    icon: "embeddings",
    note: "Semantic search and similarity over domain corpora",
  },
  {
    name: "Gemini",
    category: "AI & LLM",
    depth: "working",
    icon: "gemini",
    note: "Multimodal prompts and long-document workflows",
  },

  // ---------- Frontend ----------
  {
    name: "React",
    category: "Frontend",
    depth: "daily",
    icon: "react",
    note: "Server components, suspense and concurrent patterns",
    featured: true,
  },
  {
    name: "Next.js",
    category: "Frontend",
    depth: "daily",
    icon: "nextjs",
    note: "App Router, server actions, streaming and caching",
    featured: true,
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    depth: "daily",
    icon: "tailwind",
    note: "v4 token-first design systems",
    featured: true,
  },
  {
    name: "shadcn/ui",
    category: "Frontend",
    depth: "daily",
    icon: "shadcn",
    note: "Owned, composable component layers",
  },
  {
    name: "Three.js / R3F",
    category: "Frontend",
    depth: "fluent",
    icon: "threejs",
    note: "Real-time 3D, shaders and post-processing on the web",
    featured: true,
  },
  {
    name: "Motion",
    category: "Frontend",
    depth: "fluent",
    icon: "motion",
    note: "Layout animation and gesture-driven interaction",
  },
  {
    name: "GSAP",
    category: "Frontend",
    depth: "fluent",
    icon: "gsap",
    note: "ScrollTrigger choreography and timeline control",
  },
  {
    name: "React Native",
    category: "Frontend",
    depth: "fluent",
    icon: "reactnative",
    note: "Cross-platform apps sharing a TypeScript core",
  },
  {
    name: "TanStack Query",
    category: "Frontend",
    depth: "fluent",
    icon: "tanstack",
    note: "Server-state caching, mutations and invalidation",
  },
  {
    name: "Zustand",
    category: "Frontend",
    depth: "fluent",
    icon: "zustand",
    note: "Small, selector-driven client state",
  },

  // ---------- Backend ----------
  {
    name: "Node.js",
    category: "Backend",
    depth: "daily",
    icon: "node",
    note: "Services, workers and streaming APIs",
    featured: true,
  },
  {
    name: "Nest.js",
    category: "Backend",
    depth: "fluent",
    icon: "nestjs",
    note: "Modular, dependency-injected service architecture",
    featured: true,
  },
  {
    name: "Express.js",
    category: "Backend",
    depth: "daily",
    icon: "express",
    note: "Lean REST layers and middleware pipelines",
  },
  {
    name: "tRPC",
    category: "Backend",
    depth: "fluent",
    icon: "trpc",
    note: "End-to-end typed APIs with zero codegen",
  },
  {
    name: "Prisma",
    category: "Backend",
    depth: "daily",
    icon: "prisma",
    note: "Schema-first modelling and safe migrations",
    featured: true,
  },
  {
    name: "Drizzle ORM",
    category: "Backend",
    depth: "fluent",
    icon: "drizzle",
    note: "SQL-shaped queries with full type inference",
  },
  {
    name: "GraphQL",
    category: "Backend",
    depth: "fluent",
    icon: "graphql",
    note: "Schema design, resolvers and query batching",
  },

  // ---------- Data & Infra ----------
  {
    name: "PostgreSQL",
    category: "Data & Infra",
    depth: "daily",
    icon: "postgres",
    note: "Indexing, query plans and relational modelling",
    featured: true,
  },
  {
    name: "MongoDB",
    category: "Data & Infra",
    depth: "daily",
    icon: "mongodb",
    note: "Aggregation pipelines and document schema design",
    featured: true,
  },
  {
    name: "Redis",
    category: "Data & Infra",
    depth: "fluent",
    icon: "redis",
    note: "Caching, rate limiting, queues and pub/sub",
    featured: true,
  },
  {
    name: "Supabase",
    category: "Data & Infra",
    depth: "daily",
    icon: "supabase",
    note: "Postgres, auth, storage and row-level security",
    featured: true,
  },
  {
    name: "pgvector",
    category: "Data & Infra",
    depth: "fluent",
    icon: "pgvector",
    note: "Vector search living next to relational data",
    featured: true,
  },
  {
    name: "Pinecone",
    category: "Data & Infra",
    depth: "fluent",
    icon: "pinecone",
    note: "Managed vector index for large embedding sets",
    featured: true,
  },
  {
    name: "Qdrant",
    category: "Data & Infra",
    depth: "working",
    icon: "qdrant",
    note: "Self-hosted vector store with payload filtering",
  },
  {
    name: "Firebase",
    category: "Data & Infra",
    depth: "fluent",
    icon: "firebase",
    note: "Realtime data, auth and cloud functions",
  },
  {
    name: "Docker",
    category: "Data & Infra",
    depth: "fluent",
    icon: "docker",
    note: "Reproducible dev environments and slim images",
  },
  {
    name: "AWS",
    category: "Data & Infra",
    depth: "fluent",
    icon: "aws",
    note: "EC2, S3, Lambda and managed services in production",
    featured: true,
  },
  {
    name: "Cloudflare",
    category: "Data & Infra",
    depth: "fluent",
    icon: "cloudflare",
    note: "CDN, DNS, Workers and edge caching",
    featured: true,
  },
  {
    name: "Vercel",
    category: "Data & Infra",
    depth: "daily",
    icon: "vercel",
    note: "Edge deploys, preview environments and analytics",
  },

  // ---------- Languages ----------
  {
    name: "TypeScript",
    category: "Languages",
    depth: "daily",
    icon: "typescript",
    note: "Generics, inference and strict-mode everywhere",
    featured: true,
  },
  {
    name: "JavaScript",
    category: "Languages",
    depth: "daily",
    icon: "javascript",
    note: "The runtime underneath all of it",
    featured: true,
  },
  {
    name: "Python",
    category: "Languages",
    depth: "fluent",
    icon: "python",
    note: "Data prep, scripting and ML tooling",
  },
  {
    name: "SQL",
    category: "Languages",
    depth: "fluent",
    icon: "sql",
    note: "CTEs, window functions and query tuning",
  },

  // ---------- Tools ----------
  {
    name: "Git / GitHub",
    category: "Tools",
    depth: "daily",
    icon: "github",
    note: "Trunk-based flow, review discipline and Actions",
    featured: true,
  },
  {
    name: "VS Code",
    category: "Tools",
    depth: "daily",
    icon: "vscode",
    note: "Tuned to within an inch of its life",
  },
  {
    name: "Figma",
    category: "Tools",
    depth: "fluent",
    icon: "figma",
    note: "Reading specs and building the design-to-code bridge",
  },
  {
    name: "Postman",
    category: "Tools",
    depth: "fluent",
    icon: "postman",
    note: "Contract testing and collection-driven docs",
  },
  {
    name: "Vitest",
    category: "Tools",
    depth: "fluent",
    icon: "vitest",
    note: "Fast unit and integration coverage",
  },
  {
    name: "Playwright",
    category: "Tools",
    depth: "working",
    icon: "playwright",
    note: "End-to-end flows across real browsers",
  },
];

export const categoryDescriptions: Record<SkillCategory, string> = {
  "AI & LLM": "Agentic workflows, retrieval systems and LLM-backed products.",
  Frontend: "Interfaces, motion systems and real-time 3D on the web.",
  Backend: "APIs, services and data layers that stay fast under load.",
  "Data & Infra": "Databases, vector stores, caching and deployment.",
  Languages: "Core languages I write production code in every day.",
  Tools: "The workflow that keeps shipping predictable.",
};

export const categoryMeta: Record<SkillCategory, { cmd: string }> = {
  "AI & LLM": { cmd: "ls ~/ai" },
  Frontend: { cmd: "ls ~/frontend" },
  Backend: { cmd: "ls ~/backend" },
  "Data & Infra": { cmd: "ls ~/infra" },
  Languages: { cmd: "ls ~/languages" },
  Tools: { cmd: "ls ~/tools" },
};

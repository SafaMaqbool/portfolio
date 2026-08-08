export type ProjectCategory = "Full-Stack Web" | "Mobile App" | "AI & Automation" | "Security & Cloud";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  problem: string;
  solution: string;
  stack: string[];
  result: string;
  tags: string[];
  liveUrl: string;
};

export const projects: Project[] = [
  {
    id: "ledger-sync",
    title: "Ledger Sync — Multi-Currency Reconciliation Platform",
    category: "Full-Stack Web",
    problem: "Finance team reconciled multi-currency transactions by hand across three spreadsheets.",
    solution: "Built a Next.js reconciliation dashboard with server-rendered ledgers and real-time diffing.",
    stack: ["Next.js", "PostgreSQL", "Server Actions", "TypeScript"],
    result: "Reconciliation time dropped from 3 days to under 2 hours per cycle.",
    tags: ["Fintech", "Dashboard", "Server Actions"],
    liveUrl: "https://ledger-sync.example.com",
  },
  {
    id: "fieldops",
    title: "FieldOps — Offline-First Crew Management App",
    category: "Mobile App",
    problem: "Field crews lost job data whenever connectivity dropped on-site.",
    solution: "Shipped a React Native app with offline-first sync and conflict resolution.",
    stack: ["React Native", "Expo", "SQLite", "Background sync"],
    result: "Zero data loss incidents across 400+ field visits in the first quarter.",
    tags: ["Offline-first", "Cross-platform", "Field service"],
    liveUrl: "https://fieldops.example.com",
  },
  {
    id: "inbox-agent",
    title: "Inbox Agent — Automated Support Triage",
    category: "AI & Automation",
    problem: "Support inbox required manual tagging, translation, and routing for every ticket.",
    solution: "Designed an n8n + RAG pipeline that classifies, translates, and routes tickets automatically.",
    stack: ["n8n", "RAG pipeline", "Custom AI agent", "Webhooks"],
    result: "Cut first-response time by 68% and removed manual triage entirely.",
    tags: ["AI agent", "RAG", "Automation"],
    liveUrl: "https://inbox-agent.example.com",
  },
  {
    id: "hardened-api",
    title: "Hardened API Gateway for a Healthcare Platform",
    category: "Security & Cloud",
    problem: "Legacy API had no rate limiting, weak auth, and no audit trail ahead of a compliance review.",
    solution: "Rebuilt the gateway with RBAC, OWASP-aligned hardening, and zero-downtime CI/CD rollout.",
    stack: ["Docker", "CI/CD", "RBAC", "Audit logging"],
    result: "Passed the compliance audit with zero critical findings.",
    tags: ["Security", "Compliance", "DevOps"],
    liveUrl: "https://hardened-api.example.com",
  },
  {
    id: "storefront-scale",
    title: "Storefront Scale-Up — Headless Commerce Rebuild",
    category: "Full-Stack Web",
    problem: "Monolithic storefront couldn't handle traffic spikes during seasonal sales.",
    solution: "Re-architected as a headless Next.js storefront with edge caching and event-driven inventory.",
    stack: ["Next.js", "Edge caching", "Event-driven", "Cloudflare"],
    result: "Handled a 9x traffic spike with zero downtime during launch week.",
    tags: ["E-commerce", "Scalability", "Edge"],
    liveUrl: "https://storefront-scale.example.com",
  },
  {
    id: "credential-vault",
    title: "Credential Vault — Secrets Management Rollout",
    category: "Security & Cloud",
    problem: "API keys and credentials were scattered across .env files and Slack messages.",
    solution: "Centralized secrets into an encrypted vault with scoped, auditable access per service.",
    stack: ["Secrets management", "Encryption", "CI/CD integration"],
    result: "Eliminated hardcoded credentials across 12 services ahead of a security review.",
    tags: ["Secrets", "Hardening", "Infra"],
    liveUrl: "https://credential-vault.example.com",
  },
];

export const projectFilters: ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack Web",
  "Mobile App",
  "AI & Automation",
  "Security & Cloud",
];

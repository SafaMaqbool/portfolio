import type { LucideIcon } from "lucide-react";
import {
  Network,
  Layers,
  Smartphone,
  ShieldCheck,
  Cloud,
  Bot,
} from "lucide-react";

export type Pillar = {
  id: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  stack: string[];
  advantage: string;
};

export const pillars: Pillar[] = [
  {
    id: "architecture",
    title: "Solution Architecture & System Design",
    tagline: "API design, database schemas, scalable microservices.",
    icon: Network,
    stack: ["REST / gRPC", "PostgreSQL", "Event-driven services", "Domain modeling"],
    advantage: "Systems that scale predictably instead of being rebuilt every funding round.",
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Development",
    tagline: "Next.js 15, TypeScript, Tailwind CSS, Server Actions.",
    icon: Layers,
    stack: ["Next.js App Router", "TypeScript strict mode", "Server Actions", "Tailwind v4"],
    advantage: "Ship production UI with server-rendered performance and zero client bloat.",
  },
  {
    id: "mobile",
    title: "Mobile Application Development",
    tagline: "React Native, cross-platform architecture.",
    icon: Smartphone,
    stack: ["React Native", "Expo", "Shared TS core", "Offline-first sync"],
    advantage: "One codebase, native feel, half the maintenance surface.",
  },
  {
    id: "security",
    title: "Cybersecurity Engineering",
    tagline: "Security-by-design, OWASP Top 10 defense, hardening.",
    icon: ShieldCheck,
    stack: ["Threat modeling", "OWASP ASVS", "Secrets management", "RBAC / auth hardening"],
    advantage: "Security baked into architecture, not bolted on after an incident.",
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure & DevOps",
    tagline: "Docker, CI/CD pipelines, zero-downtime deployment.",
    icon: Cloud,
    stack: ["Docker", "GitHub Actions", "Blue/green deploys", "Observability"],
    advantage: "Ship daily without the 2am rollback anxiety.",
  },
  {
    id: "ai",
    title: "AI Automation & Workflow Engineering",
    tagline: "n8n workflows, custom AI agents, RAG pipelines.",
    icon: Bot,
    stack: ["n8n", "RAG pipelines", "Custom agents", "LLM orchestration"],
    advantage: "Replace manual busywork with workflows that run themselves.",
  },
];

export type ProblemSolution = {
  id: string;
  problem: string;
  solution: string;
  pillarId: string;
};

export const problemSolutions: ProblemSolution[] = [
  {
    id: "scale",
    problem: "Need a scalable web or mobile app?",
    solution: "Full-Stack Web & Cross-Platform Development",
    pillarId: "fullstack",
  },
  {
    id: "manual",
    problem: "Struggling with repetitive manual processes?",
    solution: "AI Workflow Engineering & n8n Integration",
    pillarId: "ai",
  },
  {
    id: "scaling",
    problem: "App scaling or security concerns?",
    solution: "System Architecture Audit & DevOps Hardening",
    pillarId: "architecture",
  },
];

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  { index: "01", title: "Discovery", description: "Understand the business goal, constraints, and success metrics." },
  { index: "02", title: "Architecture", description: "Design the system: data model, API surface, and scaling plan." },
  { index: "03", title: "UI/UX Design", description: "Wireframe and design the interface around the target user." },
  { index: "04", title: "Development", description: "Build the product in typed, tested, production-grade code." },
  { index: "05", title: "Security Audit", description: "Threat model the build and close OWASP Top 10 gaps." },
  { index: "06", title: "Testing", description: "Validate correctness, performance, and edge cases before release." },
  { index: "07", title: "Deployment", description: "Ship with CI/CD and zero-downtime release strategy." },
  { index: "08", title: "Scale & Optimization", description: "Monitor, profile, and tune as real usage grows." },
];

export type SecurityPractice = {
  title: string;
  description: string;
};

export const securityPractices: SecurityPractice[] = [
  {
    title: "OWASP Top 10 Risk Mitigation",
    description: "Every build is reviewed against the current OWASP Top 10 before it ships.",
  },
  {
    title: "Server-Side Schema Validation & Input Sanitization",
    description: "All untrusted input — forms, params, headers — is validated and sanitized server-side.",
  },
  {
    title: "Secure Authentication & Role-Based Access Controls",
    description: "Session handling and authorization checks are enforced on every mutating action.",
  },
  {
    title: "Encrypted Secrets & Environment Variable Protection",
    description: "Credentials and API keys live in encrypted secret stores, never in source control.",
  },
];

export const capabilityBadges = [
  "Next.js",
  "React Native",
  "Supabase",
  "n8n",
  "Cloudflare",
  "Docker",
  "TypeScript",
  "PostgreSQL",
];

export const pipelineStages = [
  "Idea",
  "Architecture",
  "Full-Stack Build",
  "Security Hardening",
  "AI Automation",
  "Cloud Deployment",
];

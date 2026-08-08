export type Testimonial = {
  id: string;
  domain: string;
  role: string;
  quote: string;
};

// Placeholder content — replace each quote with real client feedback once available.
// Domains are laid out to mirror the breadth of engagements (frontend, backend,
// cloud, AI, mobile, security), not to imply these are genuine reviews yet.
export const testimonials: Testimonial[] = [
  {
    id: "frontend",
    domain: "Frontend & Web",
    role: "Client — Web Platform Engagement",
    quote:
      "[Replace with a real client quote about a frontend/web engagement — what changed, how the collaboration felt, and the measurable result.]",
  },
  {
    id: "backend",
    domain: "Backend & APIs",
    role: "Client — Backend Integration Engagement",
    quote:
      "[Replace with a real client quote about a backend/API engagement — system reliability, response times, or integration outcomes.]",
  },
  {
    id: "cloud",
    domain: "Cloud & DevOps",
    role: "Client — Cloud Migration Engagement",
    quote:
      "[Replace with a real client quote about a cloud/DevOps engagement — deployment speed, uptime, or infrastructure cost impact.]",
  },
  {
    id: "ai",
    domain: "AI Automation",
    role: "Client — AI Workflow Engagement",
    quote:
      "[Replace with a real client quote about an AI automation engagement — time saved, accuracy, or workflow impact.]",
  },
  {
    id: "mobile",
    domain: "Mobile",
    role: "Client — Mobile App Engagement",
    quote:
      "[Replace with a real client quote about a mobile app engagement — user experience, reliability, or launch outcome.]",
  },
  {
    id: "security",
    domain: "Security & Compliance",
    role: "Client — Security Audit Engagement",
    quote:
      "[Replace with a real client quote about a security engagement — vulnerabilities closed, audit outcome, or peace of mind.]",
  },
];

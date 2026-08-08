import { z } from "zod";

export const projectTypes = [
  "Web Application",
  "Mobile App",
  "AI & Automation",
  "Security & Cloud",
  "Solution Architecture",
] as const;

export const budgetRanges = [
  "Under $5k",
  "$5k – $15k",
  "$15k – $50k",
  "$50k+",
  "Not sure yet",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(200),
  projectType: z.enum(projectTypes, {
    message: "Select a project type",
  }),
  budget: z.enum(budgetRanges, {
    message: "Select a budget range",
  }),
  scope: z.string().trim().min(20, "Add a bit more detail (20+ characters)").max(4000),
  company: z.string().max(0, "Spam detected").optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

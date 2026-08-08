"use server";

import { headers } from "next/headers";
import { contactSchema } from "@/lib/validations";
import { checkRateLimit } from "@/lib/rate-limit";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"name" | "email" | "projectType" | "budget" | "scope", string[]>>;
};

export async function submitContact(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const headerList = await headers();
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headerList.get("x-real-ip") ??
    "unknown";

  if (!checkRateLimit(ip)) {
    return {
      status: "error",
      message: "Too many requests. Please try again in a minute.",
    };
  }

  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    projectType: formData.get("projectType"),
    budget: formData.get("budget"),
    scope: formData.get("scope"),
    company: formData.get("company") || undefined,
  };

  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: fieldErrors,
    };
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    console.error("WEB3FORMS_ACCESS_KEY is not set");
    return {
      status: "error",
      message: "Email delivery isn't configured yet — please reach out directly at s.maq.basha@gmail.com.",
    };
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New project inquiry from ${parsed.data.name}`,
        from_name: parsed.data.name,
        name: parsed.data.name,
        email: parsed.data.email,
        "Project Type": parsed.data.projectType,
        "Budget Range": parsed.data.budget,
        "Scope Description": parsed.data.scope,
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      return {
        status: "error",
        message: "Something went wrong sending your request. Please try again or email me directly.",
      };
    }
  } catch {
    return {
      status: "error",
      message: "Something went wrong sending your request. Please try again or email me directly.",
    };
  }

  return {
    status: "success",
    message: "Thanks — your project request has been received. I'll follow up by email shortly.",
  };
}

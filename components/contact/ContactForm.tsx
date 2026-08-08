"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { projectTypes, budgetRanges } from "@/lib/validations";
import { fadeUp, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

const initialState: ContactState = { status: "idle", message: "" };

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {error?.[0] && <p className="text-xs text-red-400">{error[0]}</p>}
    </div>
  );
}

const inputClasses =
  "w-full rounded-xl border border-border-hairline bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent/60";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="rounded-2xl border border-border-hairline bg-surface/60 p-6 sm:p-8"
    >
      {state.status === "success" ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <CheckCircle2 className="text-accent" size={36} />
          <p className="max-w-sm text-sm leading-6 text-muted">{state.message}</p>
        </div>
      ) : (
        <form action={formAction} className="flex flex-col gap-5">
          {/* Honeypot field — hidden from real users, bots tend to fill it in */}
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Name" htmlFor="name" error={state.errors?.name}>
              <input id="name" name="name" type="text" required className={inputClasses} placeholder="Jane Doe" />
            </Field>
            <Field label="Email" htmlFor="email" error={state.errors?.email}>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={inputClasses}
                placeholder="jane@company.com"
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Project Type" htmlFor="projectType" error={state.errors?.projectType}>
              <select id="projectType" name="projectType" required defaultValue="" className={inputClasses}>
                <option value="" disabled>
                  Select a type
                </option>
                {projectTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Budget Range" htmlFor="budget" error={state.errors?.budget}>
              <select id="budget" name="budget" required defaultValue="" className={inputClasses}>
                <option value="" disabled>
                  Select a range
                </option>
                {budgetRanges.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Scope Description" htmlFor="scope" error={state.errors?.scope}>
            <textarea
              id="scope"
              name="scope"
              required
              rows={5}
              className={cn(inputClasses, "resize-none")}
              placeholder="What are you building, and what does success look like?"
            />
          </Field>

          {state.status === "error" && (
            <p className="text-sm text-red-400" aria-live="polite">
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all hover:bg-accent disabled:opacity-50"
          >
            {pending ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending...
              </>
            ) : (
              <>
                <Send size={16} /> Send Project Request
              </>
            )}
          </button>
        </form>
      )}
    </motion.div>
  );
}

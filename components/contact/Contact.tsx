import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Get in Touch"
        title="Tell me what you're building."
        description="Share the scope and I'll follow up with next steps within one business day."
      />
      <div className="mx-auto w-full max-w-2xl">
        <ContactForm />
      </div>
    </Section>
  );
}

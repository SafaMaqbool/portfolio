import { ExternalLink } from "lucide-react";

const links = [
  { href: "#overview", label: "Overview" },
  { href: "#architecture", label: "Architecture" },
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#security", label: "Security" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border-hairline px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-sm font-semibold tracking-widest text-foreground">
            <span className="text-accent">SM</span> / SAFA MAQBOOL
          </span>
          <div className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
            Available for New Projects
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-sm text-muted">
          <a
            href="https://github.com/SafaMaqbool"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            GitHub <ExternalLink size={13} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            LinkedIn <ExternalLink size={13} />
          </a>
        </div>
      </div>

      <p className="mx-auto mt-8 w-full max-w-6xl text-xs text-muted/70">
        © 2026 Safa Maqbool. All rights reserved.
      </p>
    </footer>
  );
}

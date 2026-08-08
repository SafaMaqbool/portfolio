import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border-hairline bg-surface/60 px-4 py-1.5 font-mono text-xs tracking-widest text-muted uppercase",
        className
      )}
    >
      {children}
    </span>
  );
}

import { cn } from "@/lib/utils";

export function Section({
  id,
  children,
  className,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 border-t border-border-hairline px-6 py-24 sm:px-10 lg:px-16", className)}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-14">{children}</div>
    </section>
  );
}

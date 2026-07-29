import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="uppercase tracking-[0.2em] text-brass text-sm font-semibold">{eyebrow}</p>
      )}
      <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-ink">{title}</h2>
      {description && <p className="mt-4 text-ink/70">{description}</p>}
    </div>
  );
}

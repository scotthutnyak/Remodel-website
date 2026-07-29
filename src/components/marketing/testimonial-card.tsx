import type { TestimonialDoc } from "@/lib/content/placeholder-data";

export function TestimonialCard({ testimonial }: { testimonial: TestimonialDoc }) {
  const rating = testimonial.rating ?? 5;
  return (
    <figure className="bg-white border border-stone-200 rounded-sm p-6 flex flex-col h-full">
      <div className="flex gap-0.5 text-brass" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            fill={i < rating ? "currentColor" : "none"}
            stroke="currentColor"
            className="h-4 w-4"
          >
            <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1 1 5.8L10 14.9l-5.21 2.74 1-5.8-4.21-4.1 5.82-.85L10 1.5z" />
          </svg>
        ))}
      </div>
      <blockquote className="mt-4 text-ink/85 flex-1">&ldquo;{testimonial.quote}&rdquo;</blockquote>
      <figcaption className="mt-4 text-sm">
        <span className="font-semibold text-ink">{testimonial.customerName}</span>
        {testimonial.projectType && (
          <span className="text-ink/60"> &middot; {testimonial.projectType}</span>
        )}
      </figcaption>
    </figure>
  );
}

import { Container } from "@/components/ui/container";

const stats = [
  { value: "15+", label: "Years in Business" },
  { value: "500+", label: "Projects Completed" },
  { value: "Licensed", label: "& Insured" },
  { value: "5.0", label: "Average Rating" },
];

export function TrustBar() {
  return (
    <section className="bg-stone-50 border-y border-stone-200">
      <Container className="py-10 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-brass">{stat.value}</p>
            <p className="mt-1 text-sm text-ink/70">{stat.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}

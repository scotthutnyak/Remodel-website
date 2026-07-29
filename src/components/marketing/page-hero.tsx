import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { placeholderImage } from "@/lib/placeholder-image";

export function PageHero({
  eyebrow,
  title,
  description,
  imageSeed,
  ctaLabel = "Request an Estimate",
  ctaHref = "/estimate",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  imageSeed: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="relative bg-graphite text-white overflow-hidden">
      <Image
        src={placeholderImage(imageSeed, 1600, 700)}
        alt=""
        fill
        priority
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/90 to-graphite/50" />
      <Container className="relative py-20 sm:py-28">
        {eyebrow && (
          <p className="uppercase tracking-[0.2em] text-brass-light text-sm font-semibold">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold max-w-2xl">{title}</h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg text-stone-200">{description}</p>
        )}
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href={ctaHref} size="lg">
            {ctaLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}

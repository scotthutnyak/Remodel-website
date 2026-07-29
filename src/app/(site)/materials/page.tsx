import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { Container } from "@/components/ui/container";
import { materials } from "@/lib/content/materials-data";
import { placeholderImage } from "@/lib/placeholder-image";

export const metadata: Metadata = {
  title: "Materials",
  description: "Compare granite, quartz, quartzite, and marble for your next project.",
};

export default function MaterialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Materials"
        title="Explore Our Countertop Materials"
        description="Every material has its own character, durability, and maintenance needs. Compare your options below."
        imageSeed="materials-hero"
      />
      <section className="py-20">
        <Container>
          <div className="grid sm:grid-cols-2 gap-8">
            {materials.map((material) => (
              <Link
                key={material.slug}
                href={`/materials/${material.slug}`}
                className="group block bg-white rounded-sm overflow-hidden border border-stone-200 hover:border-brass transition-colors"
              >
                <div className="relative aspect-[16/9]">
                  <Image
                    src={placeholderImage(material.imageSeed, 800, 450)}
                    alt={`Placeholder photo of ${material.name} countertop`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h2 className="font-serif text-2xl font-bold text-ink">{material.name}</h2>
                  <p className="mt-2 text-ink/70">{material.tagline}</p>
                  <span className="mt-4 inline-block text-brass font-semibold text-sm">
                    Learn more &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Checklist } from "@/components/marketing/checklist";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { countertopServices } from "@/lib/content/services-data";
import { materials } from "@/lib/content/materials-data";
import { placeholderImage } from "@/lib/placeholder-image";

export const metadata: Metadata = {
  title: "Countertops",
  description:
    "Granite, quartz, quartzite, and marble countertop fabrication and installation — templating, cutouts, waterfall edges, and more.",
};

export default function CountertopsPage() {
  return (
    <>
      <PageHero
        eyebrow="Countertops"
        title="Countertop Fabrication & Installation, Done Right"
        description="From material selection to templating, fabrication, and installation — we handle the entire countertop process in-house."
        imageSeed="countertop-hero"
      />

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Our Process" title="What's Included" />
          <div className="mt-10 max-w-3xl mx-auto">
            <Checklist items={countertopServices} />
          </div>
        </Container>
      </section>

      <section className="py-20 bg-stone-50">
        <Container>
          <SectionHeading eyebrow="Materials" title="Choose Your Material" />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {materials.map((material) => (
              <Link
                key={material.slug}
                href={`/materials/${material.slug}`}
                className="group block bg-white rounded-sm overflow-hidden border border-stone-200 hover:border-brass transition-colors"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={placeholderImage(material.imageSeed, 600, 450)}
                    alt={`Placeholder photo of ${material.name} countertop`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-lg font-bold text-ink">{material.name}</h3>
                  <p className="mt-1 text-sm text-ink/60">{material.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTABanner title="Get a Countertop Estimate" />
    </>
  );
}

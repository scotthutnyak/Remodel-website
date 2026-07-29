import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeading } from "@/components/marketing/section-heading";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { materials, getMaterialBySlug } from "@/lib/content/materials-data";
import { placeholderImage } from "@/lib/placeholder-image";

export function generateStaticParams() {
  return materials.map((material) => ({ slug: material.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const material = getMaterialBySlug(slug);
  if (!material) return {};
  return {
    title: `${material.name} Countertops`,
    description: material.tagline,
  };
}

export default async function MaterialPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const material = getMaterialBySlug(slug);
  if (!material) notFound();

  return (
    <>
      <PageHero
        eyebrow="Material"
        title={`${material.name} Countertops`}
        description={material.tagline}
        imageSeed={material.imageSeed}
      />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
            <Image
              src={placeholderImage(`${material.imageSeed}-detail`, 900, 700)}
              alt={`Placeholder photo of ${material.name} countertop`}
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-10">
            <div>
              <SectionHeading align="left" title="Advantages" />
              <ul className="mt-4 space-y-2">
                {material.advantages.map((item) => (
                  <li key={item} className="text-ink/80">
                    &bull; {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading align="left" title="Maintenance" />
              <ul className="mt-4 space-y-2">
                {material.maintenance.map((item) => (
                  <li key={item} className="text-ink/80">
                    &bull; {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading align="left" title="Common Uses" />
              <p className="mt-4 text-ink/80">{material.commonUses.join(" · ")}</p>
            </div>
          </div>
        </Container>
      </section>

      <CTABanner title={`Get a ${material.name} Countertop Estimate`} />
    </>
  );
}

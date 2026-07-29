import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Checklist } from "@/components/marketing/checklist";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { bathroomServices } from "@/lib/content/services-data";
import { getGalleryItems } from "@/lib/content/queries";
import { placeholderImage } from "@/lib/placeholder-image";

export const metadata: Metadata = {
  title: "Bathroom Remodeling",
  description:
    "Full-service bathroom remodeling: walk-in showers, tub-to-shower conversions, custom tile, vanities, fixtures, and project management.",
};

export default async function BathroomRemodelingPage() {
  const gallery = (await getGalleryItems())
    .filter((item) => item.category === "bathrooms" || item.category === "showers")
    .slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow="Bathroom Remodeling"
        title="Spa-Worthy Bathrooms, Start to Finish"
        description="Walk-in showers, tub-to-shower conversions, custom tile work, and vanities — designed and installed by one team."
        imageSeed="bathroom-hero"
      />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2 items-start">
          <div>
            <SectionHeading
              align="left"
              eyebrow="What's Included"
              title="Everything Your Bathroom Project Needs"
            />
            <div className="mt-8">
              <Checklist items={bathroomServices} />
            </div>
            <p className="mt-8 text-sm text-ink/60">
              Have photos, a floor plan, or rough measurements already? You can upload them
              directly when you request your estimate.
            </p>
            <div className="mt-6">
              <Button href="/estimate" size="lg">
                Request an Estimate
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
            <Image
              src={placeholderImage("bathroom-feature", 900, 700)}
              alt="Placeholder bathroom remodel photo"
              fill
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      {gallery.length > 0 && (
        <section className="py-20 bg-stone-50">
          <Container>
            <SectionHeading eyebrow="Our Work" title="Recent Bathroom Projects" />
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {gallery.map((item) => (
                <div key={item._id} className="relative aspect-[4/3] rounded-sm overflow-hidden">
                  <Image src={item.imageUrl} alt={item.alt} fill className="object-cover" />
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button href="/gallery" variant="secondary">
                View Full Gallery
              </Button>
            </div>
          </Container>
        </section>
      )}

      <CTABanner title="Ready to Reimagine Your Bathroom?" />
    </>
  );
}

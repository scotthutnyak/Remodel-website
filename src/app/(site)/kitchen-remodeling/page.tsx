import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Checklist } from "@/components/marketing/checklist";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { kitchenServices } from "@/lib/content/services-data";
import { getGalleryItems } from "@/lib/content/queries";
import { placeholderImage } from "@/lib/placeholder-image";

export const metadata: Metadata = {
  title: "Kitchen Remodeling",
  description:
    "Full-service kitchen remodeling: countertops, cabinets, islands, backsplashes, appliance layout, flooring, lighting, and project management.",
};

export default async function KitchenRemodelingPage() {
  const gallery = (await getGalleryItems())
    .filter((item) => item.category === "kitchens")
    .slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow="Kitchen Remodeling"
        title="Kitchens Built for How You Actually Live"
        description="From a single countertop swap to a full gut renovation, we handle design, fabrication, and installation under one roof."
        imageSeed="kitchen-hero"
      />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2 items-start">
          <div>
            <SectionHeading
              align="left"
              eyebrow="What's Included"
              title="Everything Your Kitchen Project Needs"
            />
            <div className="mt-8">
              <Checklist items={kitchenServices} />
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/estimate" size="lg">
                Request an Estimate
              </Button>
              <Button href="/kitchen-designer" variant="secondary" size="lg">
                Try the Kitchen Designer
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
            <Image
              src={placeholderImage("kitchen-feature", 900, 700)}
              alt="Placeholder kitchen remodel photo"
              fill
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      {gallery.length > 0 && (
        <section className="py-20 bg-stone-50">
          <Container>
            <SectionHeading eyebrow="Our Work" title="Recent Kitchen Projects" />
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

      <CTABanner title="Ready to Reimagine Your Kitchen?" />
    </>
  );
}

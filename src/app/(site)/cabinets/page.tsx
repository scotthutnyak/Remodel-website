import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Checklist } from "@/components/marketing/checklist";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cabinetServices } from "@/lib/content/services-data";
import { placeholderImage } from "@/lib/placeholder-image";

export const metadata: Metadata = {
  title: "Cabinets",
  description: "Cabinet installation and replacement for kitchens and bathrooms.",
};

export default function CabinetsPage() {
  return (
    <>
      <PageHero
        eyebrow="Cabinets"
        title="Cabinetry Built to Fit Your Space"
        description="Base, wall, tall, and vanity cabinets — installed with precision and paired seamlessly with your new countertops."
        imageSeed="cabinets-hero"
      />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2 items-start">
          <div>
            <SectionHeading align="left" eyebrow="What's Included" title="Cabinet Services" />
            <div className="mt-8">
              <Checklist items={cabinetServices} />
            </div>
            <div className="mt-10">
              <Button href="/estimate" size="lg">
                Request an Estimate
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
            <Image
              src={placeholderImage("cabinets-feature", 900, 700)}
              alt="Placeholder cabinet installation photo"
              fill
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <CTABanner title="Ready to Update Your Cabinets?" />
    </>
  );
}

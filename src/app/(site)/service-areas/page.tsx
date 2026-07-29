import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Service Areas",
  description: `Countertop, kitchen, and bathroom remodeling services in ${siteConfig.serviceAreas.join(", ")} and surrounding communities.`,
};

export default function ServiceAreasPage() {
  const mapQuery = encodeURIComponent(
    `${siteConfig.address.city}, ${siteConfig.address.state}`
  );

  return (
    <>
      <PageHero
        eyebrow="Service Areas"
        title="Where We Work"
        description={`Proudly serving ${siteConfig.serviceAreas.join(", ")} and surrounding communities.`}
        imageSeed="service-areas-hero"
      />
      <section className="py-20">
        <Container className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink">Cities We Serve</h2>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-ink/80">
              {siteConfig.serviceAreas.map((area) => (
                <li key={area}>&bull; {area}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink/60">
              Don&apos;t see your area listed? Contact us — we may still be able to help.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-sm overflow-hidden border border-stone-200">
            <iframe
              title="Service area map"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </Container>
      </section>
      <CTABanner />
    </>
  );
}

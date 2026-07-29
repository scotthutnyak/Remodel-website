import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeading } from "@/components/marketing/section-heading";
import { TrustBar } from "@/components/marketing/trust-bar";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { placeholderImage } from "@/lib/placeholder-image";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} and our approach to countertops, kitchens, and bathrooms.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={`About ${siteConfig.name}`}
        description="Placeholder company story — replace with your real founding story, mission, and team background."
        imageSeed="about-hero"
      />

      <section className="py-20">
        <Container className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
            <Image
              src={placeholderImage("about-team", 900, 700)}
              alt="Placeholder photo of the team"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Our Story" title="Placeholder Company Story" />
            <p className="mt-6 text-ink/75">
              This is placeholder copy. Replace it with your company&apos;s real story — when you
              started, what led you into countertop fabrication and remodeling, and what makes
              your team different from other contractors in the area.
            </p>
            <p className="mt-4 text-ink/75">
              We work with homeowners, contractors, builders, referrals, and walk-in customers,
              and we manage every project — from material selection to final installation — under
              one roof.
            </p>
          </div>
        </Container>
      </section>

      <TrustBar />

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Our Values" title="Why Homeowners Choose Us" />
          <div className="mt-12 grid sm:grid-cols-3 gap-8 text-center">
            {[
              {
                title: "In-House Fabrication",
                description: "Placeholder: we control quality from templating to installation.",
              },
              {
                title: "Licensed & Insured",
                description: "Placeholder: fully licensed and insured for your peace of mind.",
              },
              {
                title: "Clear Communication",
                description: "Placeholder: you'll always know your project's status and timeline.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="font-serif text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-ink/70">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}

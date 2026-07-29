import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Checklist } from "@/components/marketing/checklist";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contractors & Builders",
  description:
    "Trade pricing, plan uploads, and fabrication/installation support for contractors and builders.",
};

export default function ContractorsPage() {
  return (
    <>
      <PageHero
        eyebrow="For Professionals"
        title="Contractors & Builders"
        description="We partner with contractors, builders, and property managers on single projects and recurring work."
        imageSeed="contractors-hero"
        ctaLabel="Request Trade Pricing"
        ctaHref="/estimate?audience=contractor"
      />
      <section className="py-20">
        <Container className="max-w-3xl">
          <SectionHeading align="left" title="What You Can Submit" />
          <div className="mt-8">
            <Checklist
              columns={1}
              items={[
                "Request pricing for a specific project or standing rates",
                "Upload project plans and cabinet layouts",
                "Submit countertop measurements",
                "Request fabrication and installation services",
                "Provide project deadlines",
                "Ask about recurring-account / trade-pricing arrangements",
              ]}
            />
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/estimate?audience=contractor" size="lg">
              Submit a Trade Request
            </Button>
            <Button href={siteConfig.phoneHref} variant="secondary" size="lg">
              Call {siteConfig.phone}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

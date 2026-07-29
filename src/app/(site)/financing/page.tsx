import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { Checklist } from "@/components/marketing/checklist";

export const metadata: Metadata = {
  title: "Financing",
  description: "Financing options for your countertop, kitchen, or bathroom project.",
};

export default function FinancingPage() {
  return (
    <>
      <PageHero
        eyebrow="Financing"
        title="Flexible Financing Options"
        description="Placeholder page — details of your financing partner and plans go here once confirmed."
        imageSeed="financing-hero"
      />
      <section className="py-20">
        <Container className="max-w-2xl">
          <p className="text-ink/75">
            This is a placeholder financing page. Once you confirm whether you offer financing —
            and through which partner — this page will explain plan options, qualification
            requirements, and how to apply.
          </p>
          <div className="mt-8">
            <Checklist
              columns={1}
              items={[
                "Placeholder: monthly payment plans",
                "Placeholder: promotional 0% APR periods",
                "Placeholder: quick online application",
              ]}
            />
          </div>
        </Container>
      </section>
      <CTABanner />
    </>
  );
}

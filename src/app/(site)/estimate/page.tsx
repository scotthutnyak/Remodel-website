import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { Container } from "@/components/ui/container";
import { EstimateForm } from "@/components/forms/estimate-form";

export const metadata: Metadata = {
  title: "Request an Estimate",
  description: "Request a free estimate for your countertop, kitchen, or bathroom project.",
};

export default async function EstimatePage({
  searchParams,
}: {
  searchParams: Promise<{ audience?: string }>;
}) {
  const { audience } = await searchParams;
  const isContractor = audience === "contractor";

  return (
    <>
      <PageHero
        eyebrow={isContractor ? "Trade Pricing Request" : "Request an Estimate"}
        title={isContractor ? "Request Trade Pricing" : "Tell Us About Your Project"}
        description="Fill out the form below and our team will follow up within one business day."
        imageSeed="estimate-hero"
      />
      <section className="py-20">
        <Container className="max-w-3xl">
          <EstimateForm defaultAudience={isContractor ? "contractor" : undefined} />
        </Container>
      </section>
    </>
  );
}

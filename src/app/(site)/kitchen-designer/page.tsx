import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Kitchen Designer",
  description: "Design a basic layout of your kitchen and submit it for a quote.",
};

export default function KitchenDesignerPage() {
  return (
    <>
      <PageHero
        eyebrow="Kitchen Designer"
        title="Design Your Kitchen Layout"
        description="Coming soon: choose a kitchen shape, lay out cabinets and appliances, preview it in 3D, and submit it directly for a quote."
        imageSeed="kitchen-designer-hero"
        ctaLabel="Request an Estimate Instead"
      />
      <section className="py-20">
        <Container className="max-w-2xl text-center">
          <p className="text-ink/70">
            The interactive kitchen designer is under active development. Check back soon, or
            request an estimate now and describe your kitchen — our team will follow up.
          </p>
        </Container>
      </section>
    </>
  );
}

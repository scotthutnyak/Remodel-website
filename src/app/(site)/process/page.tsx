import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Our Process",
  description: "How a project with House of Granite LLC goes from first call to finished space.",
};

const steps = [
  {
    title: "Request an Estimate",
    description:
      "Tell us about your project — online, by phone, or with our interactive kitchen designer — and share photos, measurements, or floor plans if you have them.",
  },
  {
    title: "Consultation & Measurement",
    description:
      "We schedule an in-home or in-shop consultation to review your space, discuss materials and layout, and take precise measurements.",
  },
  {
    title: "Material Selection",
    description:
      "Choose from granite, quartz, quartzite, marble, and cabinet options that fit your style and budget.",
  },
  {
    title: "Templating",
    description:
      "Once materials and layout are finalized, we create a digital or physical template to ensure a precise fit.",
  },
  {
    title: "Fabrication",
    description:
      "Your countertops are cut, edged, and finished in our fabrication shop, including sink, cooktop, and faucet cutouts.",
  },
  {
    title: "Installation",
    description:
      "Our installation team handles removal of existing materials (if needed) and installs your new countertops, cabinets, or full remodel.",
  },
  {
    title: "Final Walkthrough",
    description:
      "We walk the finished space with you to confirm everything meets our standards — and yours.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="From First Call to Finished Space"
        description="A clear, guided process so you always know what happens next."
        imageSeed="process-hero"
      />
      <section className="py-20">
        <Container>
          <ol className="max-w-3xl mx-auto space-y-10">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-6">
                <span className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-brass text-white font-serif font-bold">
                  {i + 1}
                </span>
                <div>
                  <h2 className="font-serif text-xl font-bold text-ink">{step.title}</h2>
                  <p className="mt-1 text-ink/70">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <CTABanner />
    </>
  );
}

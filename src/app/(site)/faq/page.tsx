import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about countertops, remodeling, and our process.",
};

const faqs = [
  {
    question: "How long does a typical countertop installation take?",
    answer:
      "Most countertop projects take 1–3 weeks from templating to installation, depending on material availability and fabrication schedules. We'll give you a specific timeline during your consultation.",
  },
  {
    question: "How long does a full kitchen or bathroom remodel take?",
    answer:
      "Timelines vary by scope — a countertop-only update may take a couple weeks, while a full kitchen or bathroom renovation typically runs 3–8 weeks. We'll provide a project-specific timeline before work begins.",
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes. You can request a free estimate online, by phone, or using our interactive kitchen design tool, and our team will follow up to schedule a consultation.",
  },
  {
    question: "Do I need to remove my old countertops or cabinets myself?",
    answer:
      "No — demolition and removal of existing materials is part of our service and is included in your project scope.",
  },
  {
    question: "Can I supply my own materials?",
    answer:
      "In most cases yes, though we recommend discussing this during your consultation so we can confirm fabrication and installation compatibility.",
  },
  {
    question: "Do you work with contractors and builders?",
    answer:
      "Yes, we regularly partner with contractors and builders on both single projects and recurring work. Visit our Contractors & Builders page to get started.",
  },
  {
    question: `What areas do you serve?`,
    answer: `We serve ${siteConfig.serviceAreas.join(", ")} and surrounding communities. Visit our Service Areas page for the full list.`,
  },
  {
    question: "Is financing available?",
    answer:
      "We offer financing options for qualifying projects. Visit our Financing page for details.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        imageSeed="faq-hero"
      />
      <section className="py-20">
        <Container className="max-w-3xl">
          <FaqAccordion items={faqs} />
        </Container>
      </section>
      <CTABanner title="Still Have Questions?" description="Reach out and we'll get back to you within one business day." />
    </>
  );
}

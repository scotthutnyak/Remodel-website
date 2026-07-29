import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Request an Estimate",
  description: "Request a free estimate for your countertop, kitchen, or bathroom project.",
};

export default function EstimatePage() {
  return (
    <>
      <PageHero
        eyebrow="Request an Estimate"
        title="Tell Us About Your Project"
        imageSeed="estimate-hero"
      />
      <section className="py-20">
        <Container className="max-w-2xl text-center">
          <p className="text-ink/70">
            The full estimate form (project type, measurements, photo uploads, and scheduling)
            is being built next. In the meantime, reach out directly and we&apos;ll get your
            project started.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center rounded-sm bg-brass px-7 py-3.5 text-white font-semibold hover:bg-brass-dark transition-colors"
            >
              Call {siteConfig.phone}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center justify-center rounded-sm bg-graphite px-7 py-3.5 text-white font-semibold hover:bg-graphite-light transition-colors"
            >
              Email {siteConfig.email}
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}

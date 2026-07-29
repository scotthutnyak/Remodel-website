import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function CTABanner({
  title = "Ready to start your project?",
  description = "Request a free, no-obligation estimate and our team will follow up within one business day.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-brass">
      <Container className="py-14 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">{title}</h2>
          <p className="mt-2 text-white/90 max-w-xl">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/estimate" variant="secondary" size="lg">
            Request an Estimate
          </Button>
          <Button href={siteConfig.phoneHref} variant="outline-light" size="lg">
            Call {siteConfig.phone}
          </Button>
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <h1 className="font-serif text-4xl font-bold text-ink">Terms &amp; Conditions</h1>
        <p className="mt-4 text-sm text-ink/60">
          Placeholder document — have this reviewed by an attorney before publishing.
        </p>

        <div className="mt-10 space-y-8 text-ink/80">
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">Use of This Website</h2>
            <p className="mt-2">
              This website is provided by {siteConfig.name} for informational purposes and to
              allow customers to request estimates. By using this site, you agree not to misuse
              its forms, tools, or content.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">Estimates</h2>
            <p className="mt-2">
              Estimates requested through this website, including through the interactive kitchen
              design tool, are non-binding until confirmed in writing following an in-person or
              phone consultation.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">Intellectual Property</h2>
            <p className="mt-2">
              All content on this site, including photos, text, and the kitchen design tool, is
              the property of {siteConfig.name} unless otherwise noted.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">Limitation of Liability</h2>
            <p className="mt-2">
              {siteConfig.name} is not liable for any damages arising from the use of this
              website, including reliance on estimates generated through the kitchen design tool
              prior to a formal consultation.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">Contact Us</h2>
            <p className="mt-2">
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-brass hover:underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

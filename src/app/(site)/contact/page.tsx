import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name} — phone, email, address, and hours.`,
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`
  );

  return (
    <>
      <PageHero eyebrow="Contact Us" title="Get in Touch" imageSeed="contact-hero" />
      <section className="py-20">
        <Container className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink">Contact Information</h2>
            <dl className="mt-6 space-y-4 text-ink/80">
              <div>
                <dt className="text-sm font-semibold text-ink/50 uppercase tracking-wide">Phone</dt>
                <dd>
                  <a href={siteConfig.phoneHref} className="hover:text-brass transition-colors">
                    {siteConfig.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink/50 uppercase tracking-wide">Email</dt>
                <dd>
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-brass transition-colors">
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink/50 uppercase tracking-wide">Address</dt>
                <dd>
                  {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state}{" "}
                  {siteConfig.address.zip}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink/50 uppercase tracking-wide">Hours</dt>
                <dd>{siteConfig.hours}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/estimate" size="lg">
                Request an Estimate
              </Button>
              <Button href={siteConfig.phoneHref} variant="secondary" size="lg">
                Call Now
              </Button>
            </div>
          </div>
          <div className="aspect-[4/3] rounded-sm overflow-hidden border border-stone-200">
            <iframe
              title="Office location map"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </Container>
      </section>
      <section className="pb-20">
        <Container className="max-w-2xl">
          <h2 className="font-serif text-2xl font-bold text-ink mb-6">Send Us a Message</h2>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/marketing/section-heading";
import { CTABanner } from "@/components/marketing/cta-banner";
import { TrustBar } from "@/components/marketing/trust-bar";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import { siteConfig } from "@/lib/site-config";
import { placeholderImage } from "@/lib/placeholder-image";
import { getGalleryItems, getTestimonials } from "@/lib/content/queries";

const services = [
  {
    title: "Kitchen Remodeling",
    description: "Full renovations, islands, cabinets, backsplashes, and design assistance.",
    href: "/kitchen-remodeling",
    seed: "svc-kitchen",
  },
  {
    title: "Bathroom Remodeling",
    description: "Walk-in showers, tub-to-shower conversions, vanities, and custom tile.",
    href: "/bathroom-remodeling",
    seed: "svc-bathroom",
  },
  {
    title: "Countertops",
    description: "Granite, quartz, quartzite, and marble — fabricated and installed in-house.",
    href: "/countertops",
    seed: "svc-countertops",
  },
  {
    title: "Cabinets",
    description: "Base, wall, tall, and vanity cabinets installed with precision.",
    href: "/cabinets",
    seed: "svc-cabinets",
  },
];

const whyUs = [
  {
    title: "In-House Fabrication",
    description: "We template, cut, and finish every countertop ourselves — full quality control.",
  },
  {
    title: "One Team, Start to Finish",
    description: "Design, demolition, plumbing/electrical coordination, and installation, coordinated for you.",
  },
  {
    title: "Licensed & Insured",
    description: "Work with confidence knowing your project is fully licensed and insured.",
  },
  {
    title: "Homeowners, Contractors & Builders",
    description: "We work with everyone from first-time homeowners to repeat trade partners.",
  },
];

export default async function Home() {
  const [gallery, testimonials] = await Promise.all([getGalleryItems(), getTestimonials()]);
  const beforeAfter = gallery.filter((item) => item.category === "before-after").slice(0, 2);
  const featuredTestimonials = testimonials.filter((t) => t.featured).slice(0, 3);

  return (
    <>
      <section className="relative bg-graphite text-white overflow-hidden">
        <Image
          src={placeholderImage("home-hero", 1800, 900)}
          alt=""
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/90 to-graphite/60" />
        <Container className="relative py-24 sm:py-32">
          <p className="uppercase tracking-[0.2em] text-brass-light text-sm font-semibold">
            {siteConfig.serviceAreas.join(" • ")}
          </p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-bold max-w-3xl">
            Countertops, Kitchens &amp; Baths, Done Right
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-stone-200">{siteConfig.description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/estimate" size="lg">
              Request a Free Estimate
            </Button>
            <Button href="/kitchen-designer" size="lg" variant="outline-light">
              Try the Kitchen Designer
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-stone-200">
            <a href={siteConfig.phoneHref} className="font-semibold hover:text-brass-light transition-colors">
              📞 {siteConfig.phone}
            </a>
            <span>{siteConfig.hours}</span>
          </div>
        </Container>
      </section>

      <TrustBar />

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="What We Do" title="Our Services" />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group block bg-white rounded-sm overflow-hidden border border-stone-200 hover:border-brass transition-colors"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={placeholderImage(service.seed, 600, 450)}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-ink">{service.title}</h3>
                  <p className="mt-1 text-sm text-ink/60">{service.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 bg-stone-50">
        <Container>
          <SectionHeading eyebrow="Why Choose Us" title="Built on Craftsmanship & Trust" />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUs.map((item) => (
              <div key={item.title}>
                <h3 className="font-serif text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-ink/70">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {beforeAfter.length > 0 && (
        <section className="py-20">
          <Container>
            <SectionHeading eyebrow="Transformations" title="Before &amp; After" />
            <div className="mt-12 grid sm:grid-cols-2 gap-8">
              {beforeAfter.map((item) => (
                <div key={item._id} className="relative aspect-[4/3] rounded-sm overflow-hidden">
                  <Image src={item.imageUrl} alt={item.alt} fill className="object-cover" />
                  <span className="absolute top-3 left-3 bg-graphite text-white text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button href="/gallery" variant="secondary">
                View Full Gallery
              </Button>
            </div>
          </Container>
        </section>
      )}

      {featuredTestimonials.length > 0 && (
        <section className="py-20 bg-stone-50">
          <Container>
            <SectionHeading eyebrow="Testimonials" title="What Our Customers Say" />
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTestimonials.map((t) => (
                <TestimonialCard key={t._id} testimonial={t} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-20">
        <Container className="text-center max-w-2xl mx-auto">
          <SectionHeading
            eyebrow="Service Areas"
            title="Proudly Serving Your Community"
            description={`We serve ${siteConfig.serviceAreas.join(", ")} and surrounding communities.`}
          />
          <div className="mt-8">
            <Button href="/service-areas" variant="secondary">
              View All Service Areas
            </Button>
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}

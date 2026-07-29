import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { getTestimonials } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Reviews",
  description: "What our customers say about working with House of Granite LLC.",
};

export default async function ReviewsPage() {
  const testimonials = await getTestimonials();

  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="What Our Customers Say"
        imageSeed="reviews-hero"
      />
      <section className="py-20">
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t._id} testimonial={t} />
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-ink/60">
            Read more reviews on Google — link coming soon once your Google Business Profile is
            connected.
          </p>
        </Container>
      </section>
      <CTABanner />
    </>
  );
}

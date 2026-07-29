import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { GalleryGrid } from "@/components/marketing/gallery-grid";
import { CTABanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { getGalleryItems } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Project Gallery",
  description: "Browse our completed kitchens, bathrooms, countertops, vanities, and showers.",
};

export default async function GalleryPage() {
  const items = await getGalleryItems();

  return (
    <>
      <PageHero
        eyebrow="Project Gallery"
        title="See Our Work"
        description="Browse completed projects by category, including before-and-after transformations."
        imageSeed="gallery-hero"
      />
      <section className="py-20">
        <Container>
          <GalleryGrid items={items} />
        </Container>
      </section>
      <CTABanner title="Like What You See?" description="Let's talk about your project." />
    </>
  );
}

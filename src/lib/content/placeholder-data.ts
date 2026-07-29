import { placeholderImage } from "@/lib/placeholder-image";

export type GalleryCategory =
  | "kitchens"
  | "bathrooms"
  | "countertops"
  | "vanities"
  | "showers"
  | "before-after"
  | "commercial";

export const galleryCategories: { value: GalleryCategory; label: string }[] = [
  { value: "kitchens", label: "Kitchens" },
  { value: "bathrooms", label: "Bathrooms" },
  { value: "countertops", label: "Countertops" },
  { value: "vanities", label: "Vanities" },
  { value: "showers", label: "Showers" },
  { value: "before-after", label: "Before & After" },
  { value: "commercial", label: "Commercial" },
];

export type GalleryDoc = {
  _id: string;
  title: string;
  category: GalleryCategory;
  imageUrl: string;
  alt: string;
  featured?: boolean;
};

export const placeholderGallery: GalleryDoc[] = galleryCategories.flatMap((cat, ci) =>
  Array.from({ length: 4 }).map((_, i) => ({
    _id: `${cat.value}-${i}`,
    title: `${cat.label} Project ${i + 1}`,
    category: cat.value,
    imageUrl: placeholderImage(`${cat.value}-${i}`, 900, 700),
    alt: `Placeholder photo — ${cat.label.toLowerCase()} project`,
    featured: ci < 3 && i === 0,
  }))
);

export type TestimonialDoc = {
  _id: string;
  customerName: string;
  quote: string;
  rating?: number;
  projectType?: string;
  featured?: boolean;
};

export const placeholderTestimonials: TestimonialDoc[] = [
  {
    _id: "t1",
    customerName: "Placeholder Customer",
    quote:
      "This is a placeholder testimonial. Replace it with real customer feedback in the Sanity CMS once reviews come in.",
    rating: 5,
    projectType: "Kitchen Remodel",
    featured: true,
  },
  {
    _id: "t2",
    customerName: "Placeholder Customer",
    quote:
      "Another placeholder quote — swap in real Google or on-site reviews from the Testimonials section of the CMS.",
    rating: 5,
    projectType: "Bathroom Remodel",
    featured: true,
  },
  {
    _id: "t3",
    customerName: "Placeholder Customer",
    quote:
      "Placeholder text describing a great experience with countertop fabrication and installation.",
    rating: 5,
    projectType: "Countertop Installation",
    featured: true,
  },
];

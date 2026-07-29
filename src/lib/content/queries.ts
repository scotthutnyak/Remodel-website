import { client } from "../../../sanity/lib/client";
import { urlForImage } from "../../../sanity/lib/image";
import {
  placeholderGallery,
  placeholderTestimonials,
  type GalleryDoc,
  type TestimonialDoc,
} from "./placeholder-data";

type SanityGalleryDoc = {
  _id: string;
  title: string;
  category: string;
  image: unknown;
  featured?: boolean;
};

type SanityTestimonialDoc = {
  _id: string;
  customerName: string;
  quote: string;
  rating?: number;
  projectType?: string;
  featured?: boolean;
};

export async function getGalleryItems(): Promise<GalleryDoc[]> {
  try {
    const docs = await client.fetch<SanityGalleryDoc[]>(
      `*[_type == "galleryItem"] | order(_createdAt desc)`
    );
    if (!docs?.length) return placeholderGallery;
    return docs.map((doc) => ({
      _id: doc._id,
      title: doc.title,
      category: doc.category as GalleryDoc["category"],
      imageUrl: urlForImage(doc.image as never).width(900).height(700).url(),
      alt: doc.title,
      featured: doc.featured,
    }));
  } catch {
    return placeholderGallery;
  }
}

export async function getTestimonials(): Promise<TestimonialDoc[]> {
  try {
    const docs = await client.fetch<SanityTestimonialDoc[]>(
      `*[_type == "testimonial"] | order(_createdAt desc)`
    );
    if (!docs?.length) return placeholderTestimonials;
    return docs;
  } catch {
    return placeholderTestimonials;
  }
}

export type MaterialContent = {
  slug: string;
  name: string;
  tagline: string;
  imageSeed: string;
  advantages: string[];
  maintenance: string[];
  commonUses: string[];
};

export const materials: MaterialContent[] = [
  {
    slug: "granite",
    name: "Granite",
    tagline: "A natural stone classic — unique veining, exceptional durability.",
    imageSeed: "granite",
    advantages: [
      "100% natural stone with one-of-a-kind veining and color",
      "Extremely heat and scratch resistant",
      "Adds resale value to your home",
      "Wide range of colors and patterns available",
    ],
    maintenance: [
      "Seal annually to maintain stain resistance",
      "Clean with mild soap and water or a stone-safe cleaner",
      "Avoid harsh chemicals and abrasive scrubbers",
      "Use cutting boards and trivets to protect the surface",
    ],
    commonUses: ["Kitchen countertops", "Kitchen islands", "Bathroom vanities", "Outdoor kitchens"],
  },
  {
    slug: "quartz",
    name: "Quartz",
    tagline: "Engineered for consistency — low maintenance, highly durable.",
    imageSeed: "quartz",
    advantages: [
      "Non-porous surface — highly resistant to stains",
      "No sealing required, ever",
      "Consistent color and pattern across slabs",
      "Wide range of styles, including marble-look designs",
    ],
    maintenance: [
      "Clean with mild soap and water",
      "No sealing needed",
      "Avoid prolonged direct heat exposure",
      "Avoid harsh chemical cleaners with high pH",
    ],
    commonUses: ["Kitchen countertops", "Bathroom vanities", "Backsplashes", "Waterfall islands"],
  },
  {
    slug: "quartzite",
    name: "Quartzite",
    tagline: "A natural stone with the look of marble and the toughness of granite.",
    imageSeed: "quartzite",
    advantages: [
      "One of the hardest natural stones available",
      "Excellent heat and scratch resistance",
      "Elegant, marble-like veining",
      "Highly durable for high-traffic kitchens",
    ],
    maintenance: [
      "Seal periodically to maintain stain resistance",
      "Clean with mild soap and water",
      "Avoid acidic cleaners (vinegar, citrus-based products)",
      "Wipe up spills promptly",
    ],
    commonUses: ["Kitchen countertops", "Kitchen islands", "High-traffic work surfaces"],
  },
  {
    slug: "marble",
    name: "Marble",
    tagline: "Timeless elegance for accent spaces and lower-traffic surfaces.",
    imageSeed: "marble",
    advantages: [
      "Unmatched natural beauty and classic veining",
      "Cool surface temperature — ideal for baking prep",
      "Softens and polishes distinctively with age",
      "A premium, high-end look",
    ],
    maintenance: [
      "Seal regularly — marble is more porous than granite or quartzite",
      "Clean spills immediately, especially acidic liquids",
      "Use pH-neutral, stone-safe cleaners only",
      "Best suited to lower-traffic surfaces",
    ],
    commonUses: ["Bathroom vanities", "Fireplace surrounds", "Accent islands", "Backsplashes"],
  },
];

export function getMaterialBySlug(slug: string) {
  return materials.find((m) => m.slug === slug);
}

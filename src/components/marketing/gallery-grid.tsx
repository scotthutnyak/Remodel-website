"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { galleryCategories, type GalleryDoc } from "@/lib/content/placeholder-data";

export function GalleryGrid({ items }: { items: GalleryDoc[] }) {
  const [active, setActive] = useState<string>("all");

  const filtered = active === "all" ? items : items.filter((item) => item.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          onClick={() => setActive("all")}
          className={cn(
            "px-4 py-2 text-sm font-medium rounded-full border transition-colors",
            active === "all"
              ? "bg-graphite text-white border-graphite"
              : "border-stone-300 text-ink/70 hover:border-brass hover:text-brass"
          )}
        >
          All Projects
        </button>
        {galleryCategories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActive(cat.value)}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-full border transition-colors",
              active === cat.value
                ? "bg-graphite text-white border-graphite"
                : "border-stone-300 text-ink/70 hover:border-brass hover:text-brass"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((item) => (
          <figure
            key={item._id}
            className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone-100 group"
          >
            <Image
              src={item.imageUrl}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity">
              {item.title}
            </figcaption>
          </figure>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-ink/60">No projects in this category yet.</p>
      )}
    </div>
  );
}

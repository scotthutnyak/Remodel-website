"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { siteConfig, mainNav } from "@/lib/site-config";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur border-b border-stone-200">
      <div className="hidden md:block bg-graphite text-stone-100 text-sm">
        <Container className="flex items-center justify-between py-2">
          <div className="flex items-center gap-6">
            <a href={siteConfig.phoneHref} className="hover:text-brass-light transition-colors">
              {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-brass-light transition-colors">
              {siteConfig.email}
            </a>
          </div>
          <span className="text-stone-300">{siteConfig.hours}</span>
        </Container>
      </div>

      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo-placeholder.svg" alt={siteConfig.name} className="h-10 w-auto sm:h-12" />
          <span className="hidden xl:flex flex-col leading-tight">
            <span className="text-xs tracking-wide text-stone-300 uppercase">
              {siteConfig.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/80 hover:text-brass transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={siteConfig.phoneHref}
            className="text-sm font-semibold text-ink hover:text-brass transition-colors"
          >
            {siteConfig.phone}
          </a>
          <Button href="/estimate" size="md">
            Request an Estimate
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex flex-col justify-center gap-1.5 p-2 -mr-2"
        >
          <span className={`h-0.5 w-6 bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </Container>

      {open && (
        <div className="lg:hidden border-t border-stone-200 bg-paper">
          <Container className="py-4 flex flex-col gap-1">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-base font-medium text-ink border-b border-stone-100 last:border-none"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4">
              <a
                href={siteConfig.phoneHref}
                className="text-center text-base font-semibold text-ink py-2"
              >
                Call {siteConfig.phone}
              </a>
              <Button href="/estimate" size="lg" className="w-full" onClick={() => setOpen(false)}>
                Request an Estimate
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

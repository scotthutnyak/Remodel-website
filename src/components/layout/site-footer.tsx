import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig, footerNav } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="bg-graphite text-stone-100">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <span className="font-serif text-xl font-bold text-white">
              {siteConfig.shortName}
            </span>
            <p className="mt-3 text-sm text-stone-300 max-w-xs">
              {siteConfig.description}
            </p>
            <div className="mt-4 space-y-1 text-sm">
              <a href={siteConfig.phoneHref} className="block hover:text-brass-light transition-colors">
                {siteConfig.phone}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="block hover:text-brass-light transition-colors">
                {siteConfig.email}
              </a>
              <p className="text-stone-300">
                {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state}{" "}
                {siteConfig.address.zip}
              </p>
            </div>
          </div>

          {footerNav.map((group) => (
            <div key={group.heading}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wide">
                {group.heading}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-stone-300 hover:text-brass-light transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-300">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-brass-light transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-brass-light transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

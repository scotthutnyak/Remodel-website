import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <>
      <section className="relative bg-graphite text-white">
        <Container className="py-24 sm:py-32">
          <p className="uppercase tracking-[0.2em] text-brass-light text-sm font-semibold">
            {siteConfig.serviceAreas.join(" • ")}
          </p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-bold max-w-3xl">
            Countertops, Kitchens &amp; Baths, Done Right
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-stone-200">
            {siteConfig.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/estimate" size="lg">
              Request a Free Estimate
            </Button>
            <Button href="/kitchen-designer" size="lg" variant="outline-light">
              Try the Kitchen Designer
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <h2 className="font-serif text-3xl font-bold text-center">
            Site under construction
          </h2>
          <p className="mt-4 text-center text-ink/70 max-w-2xl mx-auto">
            This is the foundation build — design system, navigation, and layout are in
            place. Full service pages, the estimate form, and the interactive kitchen
            designer are coming next.
          </p>
        </Container>
      </section>
    </>
  );
}

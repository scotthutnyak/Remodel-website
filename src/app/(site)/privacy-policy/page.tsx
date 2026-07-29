import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-20">
      <Container className="max-w-3xl prose-container">
        <h1 className="font-serif text-4xl font-bold text-ink">Privacy Policy</h1>
        <p className="mt-4 text-sm text-ink/60">
          Placeholder document — have this reviewed by an attorney before publishing.
        </p>

        <div className="mt-10 space-y-8 text-ink/80">
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">Information We Collect</h2>
            <p className="mt-2">
              When you request an estimate, submit a form, or use our kitchen design tool, we
              collect information you provide, such as your name, phone number, email address,
              property address, project details, and any files or photos you upload.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">How We Use Your Information</h2>
            <p className="mt-2">
              We use the information you provide to respond to estimate requests, schedule
              consultations, and communicate with you about your project. We do not sell your
              personal information to third parties.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">Data Storage & Security</h2>
            <p className="mt-2">
              Submitted information is stored securely and is only accessible to authorized{" "}
              {siteConfig.name} staff.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">Cookies & Analytics</h2>
            <p className="mt-2">
              We may use analytics tools such as Google Analytics to understand how visitors use
              our site. This data is aggregated and does not personally identify you.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">Contact Us</h2>
            <p className="mt-2">
              Questions about this policy can be sent to{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-brass hover:underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";

import { ContactSection } from "@/components/home/contact-section";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Founder Support · E-CELL IIIT Pune",
};

export default function SupportPage(): React.JSX.Element {
  return (
    <main id="main-content">
      <PageHero
        description="A secondary pathway for students who want to present an idea, understand possible support routes or discuss a startup-related collaboration."
        index="07"
        title="Founder support."
      />
      <section className="border-b border-white/15 py-16">
        <div className="site-shell grid gap-8 md:grid-cols-3">
          {[
            [
              "01",
              "Present an idea",
              "Share an early concept so the team can understand the request.",
            ],
            [
              "02",
              "Request guidance",
              "Ask about an appropriate campus or ecosystem support route.",
            ],
            [
              "03",
              "Discuss a partnership",
              "Start a conversation about a relevant collaboration.",
            ],
          ].map(([number, title, description]) => (
            <article className="border-t border-white/20 pt-6" key={number}>
              <span className="text-sm text-[var(--orange)]">{number}</span>
              <h2 className="mt-8 text-2xl font-semibold text-white">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>
      <ContactSection />
    </main>
  );
}

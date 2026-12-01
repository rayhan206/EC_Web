import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = { title: "Contact · E-CELL IIIT Pune" };

export default function ContactPage(): React.JSX.Element {
  return (
    <main id="main-content">
      <PageHero
        description="Official contact details, social links and response expectations will be published here after approval."
        index="08"
        title="Contact E-CELL."
      />
      <section className="py-24">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.45fr_1fr]">
          <p className="section-eyebrow">Get in touch</p>
          <div className="border-t border-white/25">
            {[
              ["General enquiries", "Official email pending approval"],
              ["Partnerships", "Partnership contact pending approval"],
              ["Social channels", "Approved links pending"],
            ].map(([label, value]) => (
              <div
                className="grid gap-3 border-b border-white/20 py-7 sm:grid-cols-[0.45fr_1fr]"
                key={label}
              >
                <h2 className="text-lg font-semibold text-white">{label}</h2>
                <p className="text-sm text-[var(--text-muted)]">{value}</p>
              </div>
            ))}
            <Link className="quiet-action mt-10 inline-flex" href="/support">
              Open founder support
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

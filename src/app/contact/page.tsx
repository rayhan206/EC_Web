import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = { title: "Contact · E-CELL IIIT Pune" };

const EMAIL = "ecell@iiitp.ac.in";
const INSTAGRAM_URL = "https://www.instagram.com/ecell_iiitp";
const LINKEDIN_URL = "https://www.linkedin.com/company/e-cell-iiit-pune";

const channels = [
  {
    label: "Email",
    value: EMAIL,
    href: EMAIL ? `mailto:${EMAIL}` : "",
  },
  { label: "Instagram", value: INSTAGRAM_URL, href: INSTAGRAM_URL },
  { label: "LinkedIn", value: LINKEDIN_URL, href: LINKEDIN_URL },
].filter((channel) => channel.value);

export default function ContactPage(): React.JSX.Element {
  return (
    <main id="main-content">
      <PageHero
        description="Questions, partnerships or a startup idea you want to talk through? We'd love to hear from you."
        index="08"
        title="Contact E-CELL."
      />
      <section className="py-24">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.45fr_1fr]">
          <p className="section-eyebrow">Get in touch</p>
          <div className="border-t border-white/25">
            {channels.map((channel) => (
              <div
                className="grid gap-3 border-b border-white/20 py-7 sm:grid-cols-[0.45fr_1fr]"
                key={channel.label}
              >
                <h2 className="text-lg font-semibold text-white">
                  {channel.label}
                </h2>
                <a
                  className="text-sm text-[var(--text-soft)] underline-offset-4 hover:underline"
                  href={channel.href}
                  rel="noreferrer"
                  target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
                >
                  {channel.value.replace(/^mailto:|^https?:\/\/(www\.)?/, "")}
                </a>
              </div>
            ))}
            <div className="border-b border-white/20 py-7">
              <h2 className="text-lg font-semibold text-white">
                Have an idea and need a direction?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--text-muted)]">
                Student founders can reach the team through the founder support
                page.
              </p>
            </div>
            <Link className="quiet-action mt-10 inline-flex" href="/support">
              Open founder support
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
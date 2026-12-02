import type { Metadata } from "next";
import Image from "next/image";

import { PageHero } from "@/components/ui/page-hero";
import { values } from "@/content/site-content";

export const metadata: Metadata = { title: "About · E-CELL IIIT Pune" };

const nispRoadmap = [
  "Formation of the Entrepreneurship, Innovation and Incubation Cell",
  "Formation of E-Cell and I-Cell",
  "Faculty nomination for NISP implementation",
  "Creation of a Section-8 company at the Institute level",
] as const;

const valueDescriptions: Record<string, string> = {
  Curiosity:
    "We ask why before we ask how. Questioning assumptions is where every good idea starts.",
  Collaboration:
    "Great ventures are built by teams. We bring developers, designers, marketers and mentors together.",
  Creativity:
    "We back unconventional thinking and give students room to experiment, fail early and try again.",
};

export default function AboutPage(): React.JSX.Element {
  return (
    <main id="main-content">
      <PageHero
        description="The story, purpose and institutional roadmap behind IIIT Pune’s first-ever student club."
        index="01"
        title="About E-CELL."
      />
      <section className="border-b border-white/15 py-24">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.42fr_1fr]">
          <p className="section-eyebrow">Established in 2020</p>
          <div>
            <div className="about-team-photo relative aspect-[16/9] overflow-hidden">
              <Image
                alt="Members of E-CELL IIIT Pune gathered on campus"
                className="object-cover object-center"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 62vw"
                src="/assets/ecell-team-2026.png"
              />
            </div>
            <div className="mt-10 space-y-8 text-lg leading-9 text-[var(--text-soft)]">
              <p>
                The Entrepreneurship and Incubation Cell at IIIT Pune was
                established as the first-ever student club of IIIT Pune in 2020
                to create a startup-supporting ecosystem.
              </p>
              <p>
                The cell works toward a functional mechanism for scouting
                innovative ideas, enabling pre-incubation activities,
                recognising innovation and sharing entrepreneurial success
                stories across the institute community.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/15 py-24">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.42fr_1fr]">
          <p className="section-eyebrow">NISP 2019 roadmap</p>
          <div className="border-t border-white/25">
            {nispRoadmap.map((item, index) => (
              <div className="roadmap-line" key={item}>
                <span className="text-sm text-[var(--orange)]">
                  0{index + 1}
                </span>
                <p className="text-xl leading-8 font-medium text-white">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="vision-band border-b border-white/15 py-24">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.42fr_1fr]">
          <p className="section-eyebrow">Our vision</p>
          <p className="text-[clamp(2rem,4vw,4.4rem)] leading-[1.1] font-medium tracking-[-0.045em] text-white">
            To foster a collaborative environment that inspires students to
            think creatively and develop strong business acumen—then grow into a
            fully resourced ecosystem connected with E-Cells across IITs, NITs,
            IIITs and colleges nationwide.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="site-shell">
          <p className="section-eyebrow">What guides us</p>
          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-3">
            {values.map((value, index) => (
              <article
                className="min-h-64 bg-[var(--background)] p-8"
                key={value}
              >
                <span className="text-sm text-[var(--orange)]">
                  0{index + 1}
                </span>
                <h2 className="mt-20 text-3xl font-semibold tracking-[-0.04em] text-white">
                  {value}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
                  {valueDescriptions[value] ??
                    "A principle for how the cell learns, collaborates and builds meaningful entrepreneurial opportunities."}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
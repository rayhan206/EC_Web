import type { Metadata } from "next";

import { PageHero } from "@/components/ui/page-hero";
import { programs } from "@/content/site-content";

export const metadata: Metadata = { title: "Initiatives · E-CELL IIIT Pune" };

export default function ProgramsPage(): React.JSX.Element {
  return (
    <main id="main-content">
      <PageHero
        description="The connected focus areas through which E-CELL IIIT Pune scouts ideas, supports early entrepreneurial thinking and builds ecosystem exposure."
        index="02"
        title="Our initiatives."
      />
      <section className="py-24">
        <div className="site-shell border-t border-white/25">
          {programs.map((program) => (
            <article className="detail-row" key={program.number}>
              <span className="text-sm text-[var(--orange)]">
                {program.number}
              </span>
              <div>
                <p className="text-xs tracking-[0.18em] text-[var(--yellow)] uppercase">
                  {program.status}
                </p>
                <h2 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
                  {program.title}
                </h2>
              </div>
              <div>
                <p className="text-base leading-8 text-[var(--text-soft)]">
                  {program.summary}
                </p>
                <p className="mt-5 text-sm leading-7 text-[var(--text-muted)]">
                  {program.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

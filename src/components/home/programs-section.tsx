import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

import { programs } from "@/content/site-content";

export function ProgramsSection(): React.JSX.Element {
  return (
    <section className="border-b border-white/15 py-24">
      <div className="site-shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="section-eyebrow">What we work toward</p>
            <h2 className="mt-6 text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl">
              Three connected focus areas.
            </h2>
          </div>
          <Link className="text-link w-fit" href="/programs">
            Explore our initiatives{" "}
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>

        <div className="mt-14 border-t border-white/25">
          {programs.slice(0, 2).map((program) => (
            <article className="program-row" key={program.number}>
              <div>
                <h3 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                  {program.title}
                </h3>
              </div>
              <p className="max-w-xl text-sm leading-7 text-[var(--text-muted)]">
                {program.summary}
              </p>
              <Link
                aria-label={`Read about ${program.title}`}
                className="row-arrow"
                href="/programs"
              >
                <ArrowUpRight aria-hidden="true" size={22} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

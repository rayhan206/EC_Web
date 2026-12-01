import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export function AboutSection(): React.JSX.Element {
  return (
    <section className="border-b border-white/15 py-24" id="about-preview">
      <div className="site-shell grid gap-14 lg:grid-cols-[0.36fr_1fr]">
        <div className="h-fit">
          <p className="section-eyebrow">About us</p>
          <p className="about-year">Established 2020</p>
        </div>
        <div>
          <h2 className="max-w-5xl text-[clamp(2.5rem,5vw,5.2rem)] leading-[1.02] font-semibold tracking-[-0.055em] text-white">
            Building IIIT Pune’s startup community.
          </h2>
          <div className="mt-12 grid gap-8 border-t border-white/20 pt-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-3xl text-base leading-8 text-[var(--text-muted)]">
              The Entrepreneurship and Incubation Cell was established as IIIT
              Pune’s first-ever student club to scout innovative ideas, support
              pre-incubation activity, recognise innovation and share
              entrepreneurial success stories.
            </p>
            <Link className="text-link w-fit" href="/about">
              Read our complete story{" "}
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

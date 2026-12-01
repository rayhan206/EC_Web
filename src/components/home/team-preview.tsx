import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export function TeamPreview(): React.JSX.Element {
  return (
    <section className="border-b border-white/15 py-20">
      <div className="site-shell grid gap-10 lg:grid-cols-[0.36fr_1fr] lg:items-end">
        <p className="section-eyebrow">Meet the team</p>
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <h2 className="max-w-4xl text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl">
            Student-led. Institution-backed. Built together.
          </h2>
          <Link className="text-link w-fit" href="/team">
            Meet E-CELL <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export function SupportStrip(): React.JSX.Element {
  return (
    <section className="support-band py-16">
      <div className="site-shell grid gap-8 py-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-xs tracking-[0.18em] text-[var(--yellow)] uppercase">
            For student founders
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">
            Have an idea and need a direction?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">
            The support route is available as a secondary service while the club
            formalizes its intake and incubation processes.
          </p>
        </div>
        <Link className="quiet-action inline-flex w-fit" href="/support">
          Explore founder support <ArrowUpRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </section>
  );
}

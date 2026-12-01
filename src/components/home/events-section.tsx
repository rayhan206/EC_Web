import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";

import { flagshipEvents } from "@/content/site-content";

export function EventsSection(): React.JSX.Element {
  return (
    <section className="border-b border-white/15 py-24">
      <div className="site-shell grid gap-14 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <p className="section-eyebrow">Flagship events</p>
          <h2 className="mt-6 text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl">
            Ideas meet the arena.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-[var(--text-muted)]">
            From the annual E-Summit to national pitching and immersive team
            challenges, E-CELL’s events make entrepreneurship participative and
            memorable.
          </p>
          <Link className="text-link mt-9 w-fit" href="/events">
            View the full event space{" "}
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
        <div>
          <article className="featured-event">
            <div className="featured-event-image">
              <Image
                alt="E-CELL IIIT Pune community gathered during an event"
                className="object-cover object-center"
                fill
                sizes="(max-width: 1023px) 100vw, 56vw"
                src="/assets/ecell-community-gathering.png"
              />
            </div>
            <div className="featured-event-copy">
              <p>{flagshipEvents[0].format}</p>
              <h3>{flagshipEvents[0].name}</h3>
              <strong>{flagshipEvents[0].proof}</strong>
              <span>{flagshipEvents[0].summary}</span>
            </div>
          </article>
          <div className="border-t border-white/25">
            {flagshipEvents.slice(1).map((event) => (
              <article className="event-line" key={event.code}>
                <span className="text-sm text-[var(--orange)]">
                  {event.code}
                </span>
                <div>
                  <p className="text-xs tracking-[0.16em] text-white/45 uppercase">
                    {event.format}
                  </p>
                  <h3 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                    {event.name}
                  </h3>
                </div>
                <p className="text-xs leading-5 tracking-[0.08em] text-white/55 uppercase">
                  {event.proof}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

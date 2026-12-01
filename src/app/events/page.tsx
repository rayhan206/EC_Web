import type { Metadata } from "next";
import Image from "next/image";

import { PageHero } from "@/components/ui/page-hero";
import {
  eventArchive,
  eventTimeline,
  flagshipEvents,
} from "@/content/site-content";

export const metadata: Metadata = { title: "Events · E-CELL IIIT Pune" };

export default function EventsPage(): React.JSX.Element {
  return (
    <main id="main-content">
      <PageHero
        description="From the annual E-Summit to national pitching, speaker sessions and immersive challenges—explore the events that shape E-CELL’s public journey."
        index="03"
        title="Events, past and next."
      />

      <section className="border-b border-white/15 py-24">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.55fr_1fr]">
          <div>
            <p className="section-eyebrow">E-Summit IIIT Pune</p>
            <h2 className="mt-6 text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl">
              The annual flagship.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-[var(--text-muted)]">
              The Entrepreneurship Summit promotes the spirit of
              entrepreneurship through engaging activities for students from
              across India and beyond. Four editions have been conducted since
              2022, with the latest held in 2026.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-px bg-white/15">
              {[
                ["15,000+", "Registrations"],
                ["1,100+", "Colleges"],
                ["15+", "Countries"],
              ].map(([value, label]) => (
                <div className="bg-[var(--background)] py-6 pr-4" key={label}>
                  <strong className="block text-2xl text-white sm:text-3xl">
                    {value}
                  </strong>
                  <span className="mt-2 block text-[0.65rem] tracking-[0.12em] text-white/45 uppercase">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <figure className="event-flyer-frame relative mx-auto aspect-[0.83/1] w-full max-w-xl overflow-hidden">
            <Image
              alt="E-CELL IIIT Pune history and events flyer"
              className="object-cover object-top"
              fill
              sizes="(max-width: 1023px) 100vw, 42vw"
              src="/assets/ecell-history-flyer.png"
            />
          </figure>
        </div>
      </section>

      <section className="border-b border-white/15 py-24">
        <div className="site-shell">
          <p className="section-eyebrow">2026 highlights</p>
          <h2 className="mt-6 max-w-4xl text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl">
            iConclave × E-Summit.
          </h2>
          <p className="mt-7 max-w-3xl text-base leading-8 text-[var(--text-muted)]">
            The 2026 edition joined IIIT Pune’s annual techno-cultural fest with
            E-Summit, bringing the institute community and students from
            colleges across India together. IPL Auction, Startup Hunt and No Way
            Out drew more than 1,200 combined registrations.
          </p>
          <div className="mt-14 border-t border-white/25">
            {flagshipEvents.map((event) => (
              <article className="detail-row" key={event.code}>
                <span className="text-sm text-[var(--orange)]">
                  {event.code}
                </span>
                <div>
                  <p className="text-xs tracking-[0.15em] text-[var(--yellow)] uppercase">
                    {event.format}
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">
                    {event.name}
                  </h3>
                </div>
                <div>
                  <p className="text-sm leading-7 text-[var(--text-muted)]">
                    {event.summary}
                  </p>
                  <p className="mt-5 text-xs tracking-[0.12em] text-white/60 uppercase">
                    {event.proof}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/15 py-24">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.42fr_1fr]">
          <div>
            <p className="section-eyebrow">Event archive</p>
            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
              More ways to participate.
            </h2>
          </div>
          <div className="border-t border-white/25">
            {eventArchive.map((event, index) => (
              <article className="archive-line" key={event.title}>
                <span className="text-sm text-[var(--orange)]">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-xs tracking-[0.1em] text-white/45 uppercase">
                    {event.meta}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white">
                    {event.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
                    {event.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mystery-zone py-24">
        <div className="site-shell">
          <p className="section-eyebrow">Our event journey</p>
          <div className="event-timeline mt-14">
            {eventTimeline.map((entry) => (
              <article className="timeline-stop" key={entry.year}>
                <h2>{entry.year}</h2>
                {entry.events.map((event) => (
                  <p key={event}>{event}</p>
                ))}
              </article>
            ))}
          </div>
          <div className="mt-16 border-t border-white/20 pt-10">
            <p className="text-xs tracking-[0.18em] text-[var(--yellow)] uppercase">
              Coming next
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-6xl">
              The next signal remains under wraps.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--text-muted)]">
              Upcoming event names, dates, venues and registration links will
              appear here once officially announced.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

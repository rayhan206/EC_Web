import { ArrowUpRight, User } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

import { notableSpeakers } from "@/content/site-content";

export function SpeakersSection(): React.JSX.Element {
  return (
    <section className="border-b border-white/15 py-24">
      <div className="site-shell flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="section-eyebrow">Past speakers</p>
          <h2 className="mt-6 text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl">
            Voices that move ideas.
          </h2>
        </div>
        <Link className="text-link w-fit" href="/speakers">
          Open speaker archive <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </div>

      <div
        className="speaker-rail-viewport mt-14"
        aria-label="Past speaker placeholders"
      >
        <div className="speaker-rail">
          {[
            ...notableSpeakers,
            ...notableSpeakers,
            ...notableSpeakers,
            ...notableSpeakers,
          ].map((speaker, index) => {
            const itemIndex = index % notableSpeakers.length;
            return (
              <article
                aria-hidden={
                  index >= notableSpeakers.length ? "true" : undefined
                }
                className="speaker-placeholder"
                key={`${speaker.name}-${index}`}
              >
                <div
                  className="speaker-portrait"
                  role="img"
                  aria-label={`${speaker.name}, portrait pending`}
                >
                  <User aria-hidden="true" size={34} weight="light" />
                  <span>0{itemIndex + 1}</span>
                </div>
                <h3 className="mt-5 text-2xl font-medium tracking-[-0.03em] text-white">
                  {speaker.name}
                </h3>
                <p className="mt-2 text-xs tracking-[0.12em] text-white/45 uppercase">
                  {speaker.role}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

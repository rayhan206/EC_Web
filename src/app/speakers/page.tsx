import type { Metadata } from "next";
import { MicrophoneStage } from "@phosphor-icons/react/dist/ssr";

import { PageHero } from "@/components/ui/page-hero";
import { notableSpeakers } from "@/content/site-content";

export const metadata: Metadata = { title: "Past Speakers · E-CELL IIIT Pune" };

export default function SpeakersPage(): React.JSX.Element {
  return (
    <main id="main-content">
      <PageHero
        description="Breaking Conventions brings industry leaders, entrepreneurs and startup founders to IIIT Pune for candid, insightful conversations."
        index="04"
        title="Past speakers."
      />
      <section className="border-b border-white/15 py-24">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.42fr_1fr]">
          <div>
            <p className="section-eyebrow">Breaking Conventions</p>
            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
              Lessons beyond the conventional path.
            </h2>
          </div>
          <p className="text-lg leading-9 text-[var(--text-soft)]">
            One of E-Summit IIIT Pune’s legacy events, Breaking Conventions is a
            speaker series designed to expose students to the experiences,
            choices and perspectives of people who have built at scale.
          </p>
        </div>
      </section>
      <section className="py-24">
        <div className="site-shell grid gap-8 md:grid-cols-2">
          {notableSpeakers.map((speaker, index) => (
            <article className="speaker-feature" key={speaker.name}>
              <div
                className="speaker-feature-portrait"
                role="img"
                aria-label={`${speaker.name}, portrait pending`}
              >
                <MicrophoneStage aria-hidden="true" size={44} weight="light" />
                <span>0{index + 1}</span>
              </div>
              <p className="mt-7 text-xs tracking-[0.16em] text-[var(--yellow)] uppercase">
                Notable speaker
              </p>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-white">
                {speaker.name}
              </h2>
              <p className="mt-3 text-base text-[var(--text-muted)]">
                {speaker.role}
              </p>
            </article>
          ))}
        </div>
        <p className="site-shell mt-12 max-w-3xl text-sm leading-7 text-[var(--text-muted)]">
          Additional confirmed speakers, session titles, editions and approved
          portraits will be added as the archive is completed.
        </p>
      </section>
    </main>
  );
}

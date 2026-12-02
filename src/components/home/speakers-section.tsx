import { ArrowUpRight, User } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

import { notableSpeakers } from "@/content/site-content";

import styles from "./speakers-section.module.css";

const SLIDESHOW_MIN_SPEAKERS = 4;

type Speaker = (typeof notableSpeakers)[number];

function SpeakerCard({
  hidden = false,
  number,
  speaker,
}: {
  hidden?: boolean;
  number: number;
  speaker: Speaker;
}): React.JSX.Element {
  return (
    <article
      aria-hidden={hidden ? "true" : undefined}
      className="speaker-placeholder"
    >
      <div
        className="speaker-portrait"
        role="img"
        aria-label={`${speaker.name}, portrait pending`}
      >
        <User aria-hidden="true" size={34} weight="light" />
        <span>0{number}</span>
      </div>
      <h3 className="mt-5 text-2xl font-medium tracking-[-0.03em] text-white">
        {speaker.name}
      </h3>
      <p className="mt-2 text-xs tracking-[0.12em] text-white/45 uppercase">
        {speaker.role}
      </p>
    </article>
  );
}

export function SpeakersSection(): React.JSX.Element {
  const count = notableSpeakers.length;
  const isSlideshow = count >= SLIDESHOW_MIN_SPEAKERS;
  const isCompact = count <= 2;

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

      {isSlideshow ? (
        <div
          className="speaker-rail-viewport mt-14"
          aria-label="Past speakers"
        >
          <div className="speaker-rail">
            {[
              ...notableSpeakers,
              ...notableSpeakers,
              ...notableSpeakers,
              ...notableSpeakers,
            ].map((speaker, index) => (
              <SpeakerCard
                hidden={index >= count}
                key={`${speaker.name}-${index}`}
                number={(index % count) + 1}
                speaker={speaker}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="site-shell mt-14">
          <div className={isCompact ? styles.withPanel : undefined}>
            <div
              aria-label="Past speakers"
              className={isCompact ? styles.gridCompact : styles.grid}
              role="list"
              style={
                isCompact
                  ? ({ "--cols": count } as React.CSSProperties)
                  : undefined
              }
            >
              {notableSpeakers.map((speaker, index) => (
                <div key={speaker.name} role="listitem">
                  <SpeakerCard number={index + 1} speaker={speaker} />
                </div>
              ))}
            </div>

            {isCompact ? (
              <aside className={styles.panel}>
                <p className="section-eyebrow">Breaking Conventions</p>
                <h3 className={styles.panelTitle}>
                  Lessons beyond the conventional path.
                </h3>
                <p className={styles.panelText}>
                  Breaking Conventions brings industry leaders, entrepreneurs
                  and startup founders to IIIT Pune for candid, insightful
                  conversations.
                </p>
              </aside>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
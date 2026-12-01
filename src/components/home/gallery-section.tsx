import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";

export function GallerySection(): React.JSX.Element {
  return (
    <section className="border-b border-white/15 py-24">
      <div className="site-shell grid gap-14 lg:grid-cols-[0.48fr_1fr] lg:items-end">
        <div>
          <p className="section-eyebrow">Gallery</p>
          <h2 className="mt-6 text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl">
            The cell, in motion.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-[var(--text-muted)]">
            A growing visual record of the team, E-Summit editions, competitions
            and the communities E-CELL connects with.
          </p>
          <Link className="text-link mt-9 w-fit" href="/gallery">
            Open the gallery <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
        <div className="gallery-preview-grid">
          <figure className="media-photo media-slot-1">
            <Image
              alt="E-CELL IIIT Pune team on campus"
              className="object-cover object-center"
              fill
              sizes="(max-width: 1023px) 100vw, 35vw"
              src="/assets/ecell-team-2026.png"
            />
            <figcaption>Meet the people building the cell</figcaption>
          </figure>
          <figure className="media-photo">
            <Image
              alt="E-CELL IIIT Pune history and events flyer"
              className="object-cover object-top"
              fill
              sizes="(max-width: 1023px) 100vw, 24vw"
              src="/assets/ecell-history-flyer.png"
            />
            <figcaption>A record of the journey</figcaption>
          </figure>
          <figure className="media-photo">
            <Image
              alt="E-CELL IIIT Pune representatives receiving recognition at IGNITE"
              className="object-cover object-center"
              fill
              sizes="(max-width: 1023px) 100vw, 24vw"
              src="/assets/ecell-ignite-recognition.png"
            />
            <figcaption>Recognition at IGNITE</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

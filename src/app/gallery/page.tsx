import type { Metadata } from "next";
import Image from "next/image";

import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = { title: "Gallery · E-CELL IIIT Pune" };

export default function GalleryPage(): React.JSX.Element {
  return (
    <main id="main-content">
      <PageHero
        description="A visual record of the people, events and milestones behind E-CELL IIIT Pune. More approved media can be added without changing this structure."
        index="05"
        title="Gallery."
      />
      <section className="py-24">
        <div className="site-shell gallery-page-grid">
          <figure className="gallery-real-photo gallery-real-photo-team">
            <Image
              alt="E-CELL IIIT Pune team on campus"
              className="object-cover object-center"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 65vw"
              src="/assets/ecell-team-2026.png"
            />
            <figcaption>E-CELL IIIT Pune · Team photograph</figcaption>
          </figure>
          <figure className="gallery-real-photo gallery-real-photo-flyer">
            <Image
              alt="E-CELL IIIT Pune historical flyer"
              className="object-cover object-top"
              fill
              sizes="(max-width: 1023px) 100vw, 30vw"
              src="/assets/ecell-history-flyer.png"
            />
            <figcaption>The journey and event timeline</figcaption>
          </figure>
          <figure className="gallery-real-photo">
            <Image
              alt="E-CELL IIIT Pune representatives receiving recognition at IGNITE"
              className="object-cover object-center"
              fill
              sizes="(max-width: 1023px) 100vw, 32vw"
              src="/assets/ecell-ignite-recognition.png"
            />
            <figcaption>
              Recognition at IGNITE · Networking milestone
            </figcaption>
          </figure>
          <MediaPlaceholder
            className="min-h-72"
            guidance="Approved E-Summit image · 4:3"
            label="E-Summit moment"
          />
          <MediaPlaceholder
            className="min-h-72"
            guidance="Approved competition image · 4:3"
            label="Flagship event moment"
          />
          <MediaPlaceholder
            className="min-h-72"
            guidance="Approved networking image · 4:3"
            label="Community and networking"
          />
        </div>
      </section>
    </main>
  );
}

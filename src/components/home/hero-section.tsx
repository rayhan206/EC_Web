import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

import { HeroCarousel } from "@/components/home/hero-carousel";

export function HeroSection(): React.JSX.Element {
  return (
    <section className="editorial-hero border-b border-white/15">
      <div className="site-shell editorial-hero-grid">
        <div className="editorial-hero-copy">
          <h1>
            <span>E-CELL</span>
            <strong>IIIT PUNE</strong>
          </h1>
          <p className="editorial-hero-statement">
            Where student ideas take shape.
          </p>
          <p className="editorial-tagline">Inspire. Aspire. Be.</p>
          <p className="editorial-description">
            The Entrepreneurship and Incubation Cell of IIIT Pune brings
            students together to explore ideas, learn from founders and build an
            entrepreneurial community on campus.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link className="button-primary inline-flex" href="/events">
              Explore our events <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <Link className="text-link" href="/about">
              Know our story <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
        <div className="editorial-hero-media">
          <HeroCarousel />
        </div>
      </div>
    </section>
  );
}

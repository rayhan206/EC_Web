import Image from "next/image";
import Link from "next/link";

export function SiteFooter(): React.JSX.Element {
  return (
    <footer className="border-t border-white/15 py-10">
      <div className="site-shell grid gap-8 text-sm text-white/55 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <span className="brand-plate inline-flex">
            <Image
              alt="E-CELL IIIT Pune"
              className="brand-logo h-14 w-auto"
              height={360}
              src="/assets/ecell-iiit-pune-logo.jpg"
              width={602}
            />
          </span>
          <p className="mt-4 text-sm font-semibold tracking-[0.12em] text-[var(--yellow)] uppercase">
            Inspire. Aspire. Be.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <Link className="hover:text-white" href="/about">
            About
          </Link>
          <Link className="hover:text-white" href="/events">
            Events
          </Link>
          <Link className="hover:text-white" href="/gallery">
            Gallery
          </Link>
          <Link className="hover:text-white" href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

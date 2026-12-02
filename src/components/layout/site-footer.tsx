import {
  ArrowUp,
  ArrowUpRight,
  EnvelopeSimple,
  InstagramLogo,
  Lightbulb,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";

import styles from "./site-footer.module.css";

const INSTAGRAM_URL = "https://www.instagram.com/ecell_iiitp/";
const LINKEDIN_URL = "https://www.linkedin.com/company/e-cell-iiit-pune/";

const socialLinks = [
  { label: "Instagram", href: INSTAGRAM_URL, Icon: InstagramLogo },
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: LinkedinLogo },
].filter((link) => link.href);

const exploreLinks = [
  { label: "About", href: "/about" },
  { label: "Initiatives", href: "/programs" },
  { label: "Events", href: "/events" },
  { label: "Speakers", href: "/speakers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Team", href: "/team" },
] as const;

export function SiteFooter(): React.JSX.Element {
  return (
    <footer className={styles.footer}>
      <div className="site-shell">
        <div className={styles.grid}>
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
            <p className={styles.tagline}>Inspire. Aspire. Be.</p>
            <p className={styles.blurb}>
              The Entrepreneurship and Incubation Cell of IIIT Pune.
              Student-led, institution-backed, built together.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className={styles.heading}>Explore</h2>
            <ul className={`${styles.list} ${styles.listTwoCol}`}>
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link className={styles.link} href={link.href}>
                    {link.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className={styles.arrow}
                      size={14}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.heading}>Get in touch</h2>
            <ul className={styles.list}>
              <li>
                <Link className={styles.iconLink} href="/contact">
                  <EnvelopeSimple aria-hidden="true" size={20} />
                  Contact us
                  <ArrowUpRight
                    aria-hidden="true"
                    className={styles.arrow}
                    size={14}
                  />
                </Link>
              </li>
              <li>
                <Link className={styles.iconLink} href="/support">
                  <Lightbulb aria-hidden="true" size={20} />
                  Founder support
                  <ArrowUpRight
                    aria-hidden="true"
                    className={styles.arrow}
                    size={14}
                  />
                </Link>
              </li>
            </ul>
            {socialLinks.length > 0 ? (
              <div className={styles.socials}>
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    aria-label={`E-CELL IIIT Pune on ${label}`}
                    className={styles.social}
                    href={href}
                    key={label}
                    rel="noreferrer"
                    target="_blank"
                    title={label}
                  >
                    <Icon aria-hidden="true" size={20} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 E-CELL IIIT Pune. All rights reserved.</p>
          <a className={styles.top} href="#main-content">
            Back to top <ArrowUp aria-hidden="true" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
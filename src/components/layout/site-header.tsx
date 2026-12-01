"use client";

import { List, X } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { navigationItems } from "@/content/site-content";

export function SiteHeader(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu(): void {
    setIsOpen(false);
  }

  return (
    <header className="site-header sticky top-0 z-50 border-b border-white/12 backdrop-blur-xl">
      <div className="site-shell flex min-h-20 items-center justify-between gap-5">
        <Link
          aria-label="E-CELL IIIT Pune home"
          className="brand-plate shrink-0"
          href="/"
          onClick={closeMenu}
        >
          <Image
            alt="E-CELL IIIT Pune"
            className="brand-logo h-12 w-auto"
            height={360}
            priority
            src="/assets/ecell-iiit-pune-logo.jpg"
            width={602}
          />
        </Link>

        <nav
          className="hidden items-center gap-5 xl:flex"
          aria-label="Primary navigation"
        >
          {navigationItems.map((item) => (
            <Link
              aria-current={pathname === item.href ? "page" : undefined}
              className="nav-link"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <ThemeToggle />
          <Link
            className="button-primary header-support hidden shrink-0 lg:inline-flex"
            href="/support"
          >
            Founder support
          </Link>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          className="grid size-11 place-items-center border border-white/20 text-white xl:hidden"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          {isOpen ? (
            <X aria-hidden="true" size={22} />
          ) : (
            <List aria-hidden="true" size={22} />
          )}
        </button>
      </div>

      {isOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="site-shell grid gap-px border-t border-white/10 bg-white/10 py-px xl:hidden"
          id="mobile-navigation"
        >
          {navigationItems.map((item) => (
            <Link
              aria-current={pathname === item.href ? "page" : undefined}
              className="bg-[var(--background)] px-4 py-4 text-sm text-white/80"
              href={item.href}
              key={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="button-primary my-4 inline-flex justify-center"
            href="/support"
            onClick={closeMenu}
          >
            Founder support
          </Link>
        </nav>
      ) : null}
    </header>
  );
}

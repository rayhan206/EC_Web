import type { Metadata } from "next";
import { Baskervville, Geist } from "next/font/google";
import Script from "next/script";

import "./globals.css";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LogoMonochromeFilter } from "@/components/ui/logo-monochrome-filter";

const geist = Geist({
  variable: "--font-display",
  subsets: ["latin"],
});

const baskervville = Baskervville({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "E-CELL IIIT Pune",
  description:
    "Entrepreneurship and Incubation Cell at IIIT Pune — Inspire. Aspire. Be.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return (
    <html
      className="scroll-smooth"
      data-scroll-behavior="smooth"
      lang="en"
      suppressHydrationWarning
    >
      <body className={`${geist.variable} ${baskervville.variable}`}>
        <Script id="theme-initializer" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('ecell-theme');var r=t==='light'||t==='dark'?t:(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=r;document.documentElement.style.colorScheme=r}catch(e){document.documentElement.dataset.theme='dark'}})()`}
        </Script>
        <LogoMonochromeFilter />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

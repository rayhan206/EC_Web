"use client";

import { CaretLeft, CaretRight, Pause, Play } from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/assets/ecell-core-team-evening.png",
    alt: "E-CELL IIIT Pune core team members wearing club hoodies",
    label: "Core team",
    detail: "E-CELL IIIT Pune",
    fit: "object-cover",
  },
  {
    src: "/assets/hero-ignite-recognition.png",
    alt: "E-CELL IIIT Pune representatives receiving recognition at IGNITE",
    label: "Recognition",
    detail: "IGNITE networking event",
    fit: "object-cover",
  },
  {
    src: "/assets/hero-team-campus.png",
    alt: "E-CELL IIIT Pune team gathered outside the institute building",
    label: "The cell",
    detail: "Together on campus",
    fit: "object-cover",
  },
  {
    src: "/assets/hero-breaking-conventions.png",
    alt: "Breaking Conventions speaker session hosted by E-CELL IIIT Pune",
    label: "Breaking Conventions",
    detail: "Conversations with founders",
    fit: "object-cover",
  },
] as const;

const AUTO_ADVANCE_MS = 5200;

export function HeroCarousel(): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updatePreference(): void {
      setPrefersReducedMotion(mediaQuery.matches);
    }

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (isUserPaused || isHovering || prefersReducedMotion) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(intervalId);
  }, [isHovering, isUserPaused, prefersReducedMotion]);

  function showPrevious(): void {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  }

  function showNext(): void {
    setActiveIndex((current) => (current + 1) % slides.length);
  }

  const activeSlide = slides[activeIndex] ?? slides[0];

  return (
    <div
      aria-label="E-CELL community photographs"
      aria-roledescription="carousel"
      className="hero-carousel"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      role="region"
    >
      <div
        className="hero-carousel-track"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <figure
            aria-hidden={index === activeIndex ? undefined : "true"}
            className="hero-slide"
            key={slide.src}
          >
            <Image
              alt={slide.alt}
              className={`hero-slide-image ${slide.fit} object-center`}
              fill
              loading={index === 0 ? "eager" : "lazy"}
              priority={index === 0}
              sizes="(max-width: 1023px) 100vw, 58vw"
              src={slide.src}
            />
          </figure>
        ))}
      </div>

      <div className="hero-carousel-arrows">
        <button
          aria-label="Show previous photograph"
          onClick={showPrevious}
          type="button"
        >
          <CaretLeft aria-hidden="true" size={19} />
        </button>
        <button
          aria-label="Show next photograph"
          onClick={showNext}
          type="button"
        >
          <CaretRight aria-hidden="true" size={19} />
        </button>
      </div>

      <div className="hero-carousel-dots" aria-label="Choose a photograph">
        {slides.map((slide, index) => (
          <button
            aria-label={`Show photograph ${index + 1}: ${slide.label}`}
            aria-pressed={index === activeIndex}
            key={slide.src}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>

      <button
        aria-label={
          isUserPaused
            ? "Resume automatic slideshow"
            : "Pause automatic slideshow"
        }
        className="hero-carousel-pause"
        onClick={() => setIsUserPaused((current) => !current)}
        type="button"
      >
        {isUserPaused ? (
          <Play aria-hidden="true" size={16} />
        ) : (
          <Pause aria-hidden="true" size={16} />
        )}
      </button>

      <div aria-live="polite" className="hero-photo-caption">
        <span>{activeSlide.label}</span>
        <span>{activeSlide.detail}</span>
      </div>
    </div>
  );
}

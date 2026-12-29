"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DeviceShowcase } from "@/components/sections/device-showcase";
import { TiltSurface } from "@/components/motion/tilt-surface";

type Slide = { slug: string; name: string; cover?: string; coverMobile?: string };

export function HeroShowcase({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 4500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <TiltSurface className="rounded-2xl" frameClassName="border border-white/10 bg-white/5 p-3 sm:p-4">
        <div className="grid">
          {slides.map((slide, index) => (
            <Link
              key={slide.slug}
              href={`/case-study/${slide.slug}`}
              tabIndex={index === active ? 0 : -1}
              aria-hidden={index !== active}
              className={`hero-slide [grid-area:1/1] ${index === active ? "is-active" : ""}`}
            >
              <DeviceShowcase desktop={slide.cover} mobile={slide.coverMobile} alt={`Strona ${slide.name}`} priority={index === 0} />
            </Link>
          ))}
        </div>
      </TiltSurface>
      <div className="mt-3 flex flex-wrap gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.slug}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={`min-h-11 cursor-pointer rounded-xl border px-3 text-sm transition-colors ${
              index === active ? "border-amber text-on-ink" : "border-white/15 text-on-ink-muted hover:border-white/40"
            }`}
          >
            {slide.name}
          </button>
        ))}
      </div>
    </div>
  );
}

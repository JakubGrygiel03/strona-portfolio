"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { DeviceShowcase } from "@/components/sections/device-showcase";
import { TiltSurface } from "@/components/motion/tilt-surface";

type Slide = { slug: string; name: string; cover?: string; coverMobile?: string };

const INTERVAL_MS = 5000;

export function HeroShowcase({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);

  function go(next: number) {
    const count = slides.length;
    if (count === 0) return;
    setActive(((next % count) + count) % count);
  }

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, slides.length, active]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    startX.current = event.clientX;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (startX.current === null) return;
    const delta = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(delta) < 40) return;
    go(active + (delta < 0 ? 1 : -1));
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <TiltSurface className="rounded-2xl" frameClassName="border border-white/10 bg-white/5 p-3 sm:p-4">
        <div
          className="hero-stage-slides grid touch-pan-y"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            startX.current = null;
          }}
        >
          {slides.map((slide, index) => (
            <Link
              key={slide.slug}
              href={`/case-study/${slide.slug}`}
              tabIndex={index === active ? 0 : -1}
              aria-hidden={index !== active}
              className={`hero-slide [grid-area:1/1] ${index === active ? "is-active" : ""}`}
            >
              <DeviceShowcase
                desktop={slide.cover}
                mobile={slide.coverMobile}
                alt={`Strona ${slide.name}`}
                priority={index === 0}
              />
            </Link>
          ))}
        </div>
      </TiltSurface>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          type="button"
          aria-label="Poprzednia realizacja"
          onClick={() => go(active - 1)}
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-on-ink transition-[border-color,transform,background-color] duration-200 hover:border-white/40 hover:bg-white/5 active:scale-95"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <div className="flex flex-1 items-center justify-center gap-2" role="tablist" aria-label="Widoczne realizacje">
          {slides.map((slide, index) => (
            <button
              key={slide.slug}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={slide.name}
              onClick={() => go(index)}
              className={`h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-300 ${
                index === active ? "w-8 bg-amber" : "w-4 bg-white/30 hover:bg-white/55"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Następna realizacja"
          onClick={() => go(active + 1)}
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-on-ink transition-[border-color,transform,background-color] duration-200 hover:border-white/40 hover:bg-white/5 active:scale-95"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-2 text-center text-sm text-on-ink-muted">{slides[active]?.name}</p>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Slide {
  label: string;
  image: string;
}

interface Props {
  slides?: Slide[];
}

const defaultSlides: Slide[] = [
  { label: "EXTERIOR",  image: "/image copy 2.png" },
  { label: "ENTRANCE",  image: "/image copy 3.png" },
  { label: "AMENITIES", image: "/image copy 4.png" },
];

const EASE_POWER = 2;

function easeInOut(t: number): number {
  return t < 0.5
    ? 2 * t * t
    : 1 - Math.pow(-2 * t + 2, EASE_POWER) / 2;
}

export default function ParallaxGallery({ slides = defaultSlides }: Props) {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const stickyRef   = useRef<HTMLDivElement>(null);
  const n = slides.length;

  // Track actual sticky panel height so outerVH stays in sync
  const [panelH, setPanelH] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (stickyRef.current) setPanelH(stickyRef.current.offsetHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || panelH === 0) return;

    const panels = Array.from(section.querySelectorAll<HTMLDivElement>(".pg-panel"));
    const inners = Array.from(section.querySelectorAll<HTMLDivElement>(".pg-inner"));

    const onScroll = () => {
      const stepPx  = panelH; // one full panel height per slide
      const scrolled = window.scrollY - section.offsetTop;

      panels.forEach((panel, i) => {
        const inner = inners[i];
        const raw      = scrolled - i * stepPx;
        const rawProg  = Math.max(0, Math.min(1, raw / stepPx));
        const progress = easeInOut(rawProg);

        panel.style.clipPath   = `inset(0 0 ${progress * 100}% 0 round 0px)`;
        panel.style.willChange = "clip-path";

        inner.style.transform  = `translateY(${-rawProg * 8}%)`;
        inner.style.willChange = "transform";
      });
    };

    let rafId = 0;
    const onScrollRAF = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(onScroll);
    };

    window.addEventListener("scroll", onScrollRAF, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScrollRAF);
      cancelAnimationFrame(rafId);
    };
  }, [n, panelH]);

  // (n-1) transitions + 1 panel to view last slide = n panels total
  // But outer must end exactly when last slide is fully visible → (n-1)*panelH + panelH = n*panelH
  // To remove bottom gap: use (n-1)*panelH so sticky exits right after last transition
  const outerPx = panelH > 0 ? (n - 1) * panelH + Math.round(panelH * 0.01) : 0;

  return (
    <div
      ref={sectionRef}
      className="relative w-full"
      style={{
        height: outerPx > 0 ? `${outerPx}px` : `${(n - 1) * 60}vh`,
        backgroundColor: '#f6f3ea',
      }}
    >
      <div
        ref={stickyRef}
        className="sticky top-16 sm:top-20 w-full overflow-hidden"
        style={{ aspectRatio: '16/9', maxHeight: 'calc(100svh - 4rem)' }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.label}
            className="pg-panel absolute inset-0 w-full h-full overflow-hidden"
            style={{
              zIndex: slides.length - i,
              clipPath: "inset(0 0 0% 0 round 0px)",
            }}
          >
            <div
              className="pg-inner absolute left-0 right-0"
              style={{ top: "-10%", bottom: "-10%" }}
            >
              <Image
                src={slide.image}
                alt={slide.label}
                fill
                className="object-cover object-center"
                sizes="100vw"
                priority={i === 0}
              />
            </div>

            <div className="absolute top-6 left-6 z-10">
              <span className="bg-[#1a2a3a]/80 backdrop-blur-sm text-white text-xs font-semibold tracking-[0.2em] uppercase px-4 py-2">
                {slide.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

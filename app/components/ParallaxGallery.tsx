"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

interface Slide {
  label: string;
  image: string;
}

interface Props {
  slides?: Slide[];
  showFeaturedHeading?: boolean;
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

export default function ParallaxGallery({ slides = defaultSlides, showFeaturedHeading = false }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef  = useRef<HTMLDivElement>(null);

  const totalPanels = slides.length + (showFeaturedHeading ? 1 : 0);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky  = stickyRef.current;
    if (!section || !sticky) return;

    const panels = Array.from(section.querySelectorAll<HTMLDivElement>(".pg-panel"));
    const inners = Array.from(section.querySelectorAll<HTMLDivElement>(".pg-inner"));

    // Always read live sticky height — avoids window.innerHeight mismatch
    const updateHeight = () => {
      const h = sticky.offsetHeight;
      section.style.height = `${totalPanels * h}px`;
    };

    const onScroll = () => {
      const h       = sticky.offsetHeight;
      const stepPx  = h;
      const scrolled = window.scrollY - section.offsetTop;

      panels.forEach((panel, i) => {
        const inner   = inners[i];
        const raw     = scrolled - i * stepPx;
        const rawProg = Math.max(0, Math.min(1, raw / stepPx));
        const progress = easeInOut(rawProg);

        panel.style.clipPath   = `inset(0 0 ${progress * 100}% 0 round 0px)`;
        panel.style.willChange = "clip-path";

        if (inner) {
          inner.style.transform  = `translateY(${-rawProg * 8}%)`;
          inner.style.willChange = "transform";
        }
      });
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);

    let rafId = 0;
    const onScrollRAF = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(onScroll);
    };

    window.addEventListener("scroll", onScrollRAF, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("resize", updateHeight);
      window.removeEventListener("scroll", onScrollRAF);
      cancelAnimationFrame(rafId);
    };
  }, [totalPanels]);

  return (
    <div
      ref={sectionRef}
      className="relative w-full"
      style={{ backgroundColor: '#f6f3ea' }}
    >
      <div
        ref={stickyRef}
        className="sticky top-16 sm:top-20 w-full overflow-hidden"
        style={{ height: 'calc(100svh - 4rem)' }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.label}
            className="pg-panel absolute inset-0 w-full h-full overflow-hidden"
            style={{ zIndex: totalPanels - i, clipPath: "inset(0 0 0% 0 round 0px)" }}
          >
            <div className="pg-inner absolute left-0 right-0" style={{ top: "-10%", bottom: "-10%" }}>
              <Image src={slide.image} alt={slide.label} fill className="object-cover object-center" sizes="100vw" priority={i === 0} />
            </div>
            <div className="absolute top-6 left-6 z-10">
              <span className="bg-[#1a2a3a]/80 backdrop-blur-sm text-white text-xs font-semibold tracking-[0.2em] uppercase px-4 py-2">
                {slide.label}
              </span>
            </div>
          </div>
        ))}

        {showFeaturedHeading && (
          <div
            className="pg-panel absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center px-6"
            style={{ zIndex: 1, clipPath: "inset(0 0 0% 0 round 0px)", backgroundColor: '#f6f3ea' }}
          >
            <p className="text-[#9a9a9a] text-[10px] tracking-[0.5em] uppercase font-semibold mb-4">FEATURED</p>
            <h2
              className="text-[#b8923e] text-4xl sm:text-5xl md:text-6xl font-light tracking-[0.2em] sm:tracking-[0.3em] uppercase"
              style={{ fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif' }}
            >
              PROJECTS
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}

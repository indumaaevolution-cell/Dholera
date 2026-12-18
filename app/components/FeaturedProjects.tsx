'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

const slides = [
  { label: 'GREENZ', image: '/Greenz_16-9_4K.png' },
  { label: 'EARTH-2', image: '/Earth--2.jpeg' },
];

const SCROLL_PER_SLIDE_VH = 100;
const EASE_POWER = 2;

function easeInOut(t: number): number {
  return t < 0.5
    ? 2 * t * t
    : 1 - Math.pow(-2 * t + 2, EASE_POWER) / 2;
}

export default function FeaturedProjects() {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = galleryRef.current;
    if (!section) return;

    const panels = Array.from(section.querySelectorAll<HTMLDivElement>('.fp-panel'));
    const inners = Array.from(section.querySelectorAll<HTMLDivElement>('.fp-inner'));

    const onScroll = () => {
      const vh = window.innerHeight;
      const stepPx = vh * (SCROLL_PER_SLIDE_VH / 100);
      const scrolled = window.scrollY - section.offsetTop;

      panels.forEach((panel, i) => {
        const inner = inners[i];
        const raw = scrolled - i * stepPx;
        const rawProg = Math.max(0, Math.min(1, raw / stepPx));
        const progress = easeInOut(rawProg);

        panel.style.clipPath = `inset(0 0 ${progress * 100}% 0 round 0px)`;
        panel.style.willChange = 'clip-path';

        inner.style.transform = `translateY(${-rawProg * 8}%)`;
        inner.style.willChange = 'transform';
      });
    };

    let rafId = 0;
    const onScrollRAF = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(onScroll);
    };

    window.addEventListener('scroll', onScrollRAF, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScrollRAF);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const outerVH = (slides.length - 1) * SCROLL_PER_SLIDE_VH + 100;

  return (
    <section className="w-full" style={{ backgroundColor: '#f6f3ea' }}>

      {/* ── FEATURED / PROJECTS heading — normal scroll, no animation ── */}
      <div className="pb-6 sm:py-10 sm:pb-14 px-4 sm:px-6 flex flex-col items-center text-center">
        <p className="text-[#9a9a9a] text-[10px] tracking-[0.5em] uppercase font-semibold mb-3 sm:mb-4">
          FEATURED
        </p>
        <h2
          className="text-[#b8923e] text-4xl sm:text-5xl md:text-6xl font-light tracking-[0.2em] sm:tracking-[0.3em] uppercase"
          style={{ fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif' }}
        >
          PROJECTS
        </h2>
      </div>

      {/* ── Curtain-clip parallax gallery (images only) ── */}
      <div
        ref={galleryRef}
        className="relative w-full"
        style={{ height: `${outerVH}vh` }}
      >
        <div className="sticky top-0 w-full h-screen overflow-hidden">
          {slides.map((slide, i) => (
            <div
              key={slide.label}
              className="fp-panel absolute inset-0 w-full h-full overflow-hidden"
              style={{
                zIndex: slides.length - i,
                clipPath: 'inset(0 0 0% 0 round 0px)',
              }}
            >
              <div
                className="fp-inner absolute left-0 right-0"
                style={{ top: '-10%', bottom: '-10%' }}
              >
                <Image
                  src={slide.image}
                  alt={slide.label}
                  fill
                  className="object-contain object-center"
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

    </section>
  );
}

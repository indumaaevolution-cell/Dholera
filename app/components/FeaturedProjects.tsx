'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// Panel 0 = Greenz, Panel 1 = FEATURED heading, Panel 2 = Earth-2
const TOTAL = 3;
const EASE_POWER = 2;

function easeInOut(t: number): number {
  return t < 0.5
    ? 2 * t * t
    : 1 - Math.pow(-2 * t + 2, EASE_POWER) / 2;
}

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef  = useRef<HTMLDivElement>(null);
  const [panelH, setPanelH] = useState(0);

  // Measure actual sticky div height (accounts for mobile/desktop differences)
  useEffect(() => {
    const measure = () => {
      if (stickyRef.current) setPanelH(stickyRef.current.offsetHeight);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || panelH === 0) return;

    const panels = Array.from(section.querySelectorAll<HTMLDivElement>('.fp-panel'));
    const inners = Array.from(section.querySelectorAll<HTMLDivElement>('.fp-inner'));

    const onScroll = () => {
      const stepPx   = panelH;
      const scrolled = window.scrollY - section.offsetTop;

      panels.forEach((panel, i) => {
        const raw      = scrolled - i * stepPx;
        const rawProg  = Math.max(0, Math.min(1, raw / stepPx));
        const progress = easeInOut(rawProg);

        panel.style.clipPath   = `inset(0 0 ${progress * 100}% 0 round 0px)`;
        panel.style.willChange = 'clip-path';

        const inner = inners[i];
        if (inner) {
          inner.style.transform  = `translateY(${-rawProg * 8}%)`;
          inner.style.willChange = 'transform';
        }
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
  }, [panelH]);

  // All TOTAL panels need to scroll: TOTAL * panelH outer height
  const outerPx = panelH > 0 ? TOTAL * panelH : 0;

  return (
    <div
      ref={sectionRef}
      className="relative w-full"
      style={{
        height: outerPx > 0 ? `${outerPx}px` : '0px',
        backgroundColor: '#f6f3ea',
      }}
    >
      <div
        ref={stickyRef}
        className="sticky top-16 sm:top-20 w-full overflow-hidden"
        style={{ height: 'calc(100svh - 4rem)' }}
      >

        {/* ── Panel 0 (top): Greenz image ── */}
        <div
          className="fp-panel absolute inset-0 w-full h-full overflow-hidden"
          style={{ zIndex: 3, clipPath: 'inset(0 0 0% 0 round 0px)' }}
        >
          <div
            className="fp-inner absolute left-0 right-0"
            style={{ top: '-10%', bottom: '-10%' }}
          >
            <Image
              src="/Greenz_16-9_4K.png"
              alt="Greenz"
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority
            />
          </div>
          <div className="absolute top-6 left-6 z-10">
            <span className="bg-[#1a2a3a]/80 backdrop-blur-sm text-white text-xs font-semibold tracking-[0.2em] uppercase px-4 py-2">
              GREENZ
            </span>
          </div>
        </div>

        {/* ── Panel 1 (middle): FEATURED / PROJECTS heading ── */}
        <div
          className="fp-panel absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center px-6"
          style={{ zIndex: 2, clipPath: 'inset(0 0 0% 0 round 0px)', backgroundColor: '#ffffff' }}
        >
          <div className="fp-inner flex flex-col items-center justify-center w-full h-full">
            <p className="text-[#9a9a9a] text-[10px] tracking-[0.5em] uppercase font-semibold mb-4">
              FEATURED
            </p>
            <h2
              className="text-[#b8923e] text-4xl sm:text-5xl md:text-6xl font-light tracking-[0.2em] sm:tracking-[0.3em] uppercase"
              style={{ fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif' }}
            >
              PROJECTS
            </h2>
          </div>
        </div>

        {/* ── Panel 2 (bottom): Earth-2 image ── */}
        <div
          className="fp-panel absolute inset-0 w-full h-full overflow-hidden"
          style={{ zIndex: 1, clipPath: 'inset(0 0 0% 0 round 0px)', backgroundColor: '#f6f3ea' }}
        >
          <div
            className="fp-inner absolute left-0 right-0"
            style={{ top: '-10%', bottom: '-10%' }}
          >
            <Image
              src="/Earth--2.jpeg"
              alt="Earth-2"
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
          <div className="absolute top-6 left-6 z-10">
            <span className="bg-[#1a2a3a]/80 backdrop-blur-sm text-white text-xs font-semibold tracking-[0.2em] uppercase px-4 py-2">
              EARTH-2
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

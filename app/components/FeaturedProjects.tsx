'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

const EASE_POWER = 2;

function easeInOut(t: number): number {
  return t < 0.5
    ? 2 * t * t
    : 1 - Math.pow(-2 * t + 2, EASE_POWER) / 2;
}

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky  = stickyRef.current;
    if (!section || !sticky) return;

    const updateHeight = () => {
      section.style.height = `${sticky.offsetHeight}px`;
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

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
        <Image
          src="/Earth--2.jpeg"
          alt="Earth-2"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute top-6 left-6 z-10">
          <span className="bg-[#1a2a3a]/80 backdrop-blur-sm text-white text-xs font-semibold tracking-[0.2em] uppercase px-4 py-2">
            EARTH-2
          </span>
        </div>
      </div>
    </div>
  );
}

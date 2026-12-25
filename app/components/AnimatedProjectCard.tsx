"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Project {
  num: string;
  title: string;
  desc: string;
  image: string;
  flip: boolean;
  slug: string;
}

interface Props {
  project: Project;
  index: number;
  isLast: boolean;
}

export default function AnimatedProjectCard({ project, index, isLast }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Alternate: even index → image left slides from left, text from right
  //            odd index  → image right slides from right, text from left
  const imgFrom  = project.flip ? "md:translate-x-16" : "md:-translate-x-16";
  const textFrom = project.flip ? "md:-translate-x-16" : "md:translate-x-16";

  const base    = "transition-all duration-700 ease-out";
  const hidden  = `opacity-0 translate-y-8 ${imgFrom}`;
  const shown   = "opacity-100 translate-y-0 md:translate-x-0";

  const textDelay  = "delay-150";
  const circleDelay = "delay-75";

  return (
    <div ref={ref} className="relative mb-14 sm:mb-20">
      <div className="flex flex-col md:grid md:grid-cols-[1fr_100px_1fr] md:items-center">

        {/* Image */}
        <div className={`w-full md:z-10 ${project.flip ? "md:order-3" : "md:order-1"}`}>
          <div className={`${base} ${visible ? shown : `opacity-0 translate-y-8 ${imgFrom}`}`}>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 group w-full">
              <Image
                src={project.image}
                alt={project.title}
                width={0}
                height={0}
                sizes="(max-width: 768px) 100vw, 45vw"
                className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Center circle */}
        <div className="hidden md:flex md:order-2 flex-col items-center justify-center self-stretch z-20">
          <div className="hidden md:block w-px flex-1 bg-[#b03570]/20" />
          <div
            className={`${base} ${circleDelay} ${visible ? "opacity-100 scale-100" : "opacity-0 scale-50"} w-16 h-16 rounded-full bg-[#b03570] border-4 border-white flex items-center justify-center shadow-xl text-white font-bold text-xl flex-shrink-0`}
          >
            {project.num}
          </div>
          {!isLast && (
            <>
              <div className="w-px h-8 bg-[#b03570]/20 mt-2" />
              <div className="w-3 h-3 rounded-full border-2 border-[#b03570]/40 flex-shrink-0" />
              <div className="w-px flex-1 bg-[#b03570]/20 mt-2" />
            </>
          )}
          {isLast && <div className="hidden md:block w-px flex-1 bg-[#b03570]/20" />}
        </div>

        {/* Text */}
        <div
          className={`w-full flex flex-col justify-center pt-5 md:pt-0 md:px-8 md:z-10 ${project.flip ? "md:order-1" : "md:order-3"}`}
        >
          <div
            className={`${base} ${textDelay} ${visible ? shown : `opacity-0 translate-y-8 ${textFrom}`}`}
          >
            {/* Mobile: circle inline with title */}
            <div className="flex items-center gap-3 mb-3 md:hidden">
              <div className="w-10 h-10 rounded-full bg-[#b03570] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {project.num}
              </div>
              <h3 className="text-[#0d1b2e] text-lg font-extrabold leading-tight">
                {project.title}
              </h3>
            </div>

            {/* Desktop title */}
            <h3 className="hidden md:block text-[#0d1b2e] text-xl lg:text-2xl font-extrabold mb-3 leading-tight">
              {project.title}
            </h3>

            <p className="text-[#5a5a5a] text-sm leading-relaxed mb-5">
              {project.desc}
            </p>

            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 bg-[#b03570] text-white text-xs font-bold tracking-widest uppercase px-6 py-3 w-fit hover:bg-[#92295d] transition-colors rounded-sm group"
            >
              READ MORE
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

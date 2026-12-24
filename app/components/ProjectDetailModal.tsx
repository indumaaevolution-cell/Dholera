"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

export interface ProjectDetail {
  title: string;
  subtitle?: string;
  image: string;
  description: string[];
  stats?: { icon: string; value: string; label: string }[];
  bottomBadge?: string;
  bottomCta?: string;
  ctaLabel?: string;
}

interface Props {
  project: ProjectDetail | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: Props) {
  // Close on ESC key
  useEffect(() => {
    if (!project) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [project, onClose]);

  // Prevent body scroll when open
  useEffect(() => {
    if (project) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal box */}
      <div
        className="relative bg-white w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left — image panel */}
        <div className="relative w-full md:w-[46%] flex-shrink-0 min-h-[260px] md:min-h-0">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 46vw"
          />

          {/* Top badge */}
          {project.subtitle && (
            <div className="absolute top-4 left-0 right-0 flex justify-center px-4">
              <div className="bg-[#0d1b2e]/80 backdrop-blur-sm text-white text-[10px] font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded text-center">
                — {project.subtitle} —
              </div>
            </div>
          )}

          {/* Stats row */}
          {project.stats && (
            <div className="absolute bottom-10 left-0 right-0 px-3">
              <div className="bg-white/95 backdrop-blur-sm rounded-lg p-2 grid grid-cols-4 gap-1">
                {project.stats.map((s) => (
                  <div key={s.label} className="flex flex-col items-center text-center px-1">
                    <span className="text-[10px] mb-0.5">{s.icon}</span>
                    <span className="text-[#1a56db] text-[11px] font-extrabold leading-tight">{s.value}</span>
                    <span className="text-[#666] text-[9px] leading-tight">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom bar */}
          {project.bottomBadge && (
            <div className="absolute bottom-0 left-0 right-0 bg-[#0d1b2e] flex items-center gap-2 px-3 py-2">
              <span className="text-[#c9a84c] text-[9px] font-bold tracking-wide uppercase flex-1">
                {project.bottomBadge}
              </span>
              {project.bottomCta && (
                <span className="text-[#4ade80] text-[9px] font-bold tracking-wide uppercase text-right">
                  📈 {project.bottomCta}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right — content */}
        <div className="flex-1 p-6 sm:p-8 overflow-y-auto flex flex-col justify-center">
          <h2 className="text-[#0d1b2e] text-2xl sm:text-3xl font-extrabold mb-4 leading-tight">
            {project.title}
          </h2>

          <div className="space-y-3 mb-6">
            {project.description.map((para, i) => (
              <p key={i} className="text-[#444] text-sm leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#1a56db] text-white text-xs font-bold tracking-widest uppercase px-6 py-3 w-fit hover:bg-[#1446b8] transition-colors"
          >
            {project.ctaLabel ?? "VIEW PLOTS NEAR DHOLERA AIRPORT"}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 12h14" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

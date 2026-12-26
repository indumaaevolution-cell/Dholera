"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";

interface GalleryImage {
  src: string;
  label: string;
}

interface Props {
  images: GalleryImage[];
}

export default function GalleryLightbox({ images }: Props) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const open  = (i: number) => setActiveIdx(i);
  const close = () => setActiveIdx(null);

  const prev = useCallback(() => {
    setActiveIdx((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  }, [images.length]);

  const next = useCallback(() => {
    setActiveIdx((i) => (i === null ? null : (i + 1) % images.length));
  }, [images.length]);

  // Keyboard nav
  useEffect(() => {
    if (activeIdx === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape")     close();
      if (e.key === "ArrowLeft")  prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [activeIdx, prev, next]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = activeIdx !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [activeIdx]);

  return (
    <>
      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => open(idx)}
            className="relative rounded-xl overflow-hidden shadow-md group focus:outline-none focus:ring-2 focus:ring-[#b03570]"
            style={{ aspectRatio: "4/3" }}
            aria-label={`View ${img.label}`}
          >
            <Image
              src={img.src}
              alt={img.label}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, 33vw"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15zM10.5 7.5v6m-3-3h6" />
              </svg>
            </div>
            {img.label && (
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-[10px] font-semibold">{img.label}</span>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox overlay */}
      {activeIdx !== null && (
        <div
          className="fixed inset-0 z-[300] bg-black/90 flex items-center justify-center"
          onClick={close}
        >
          {/* Close */}
          <button
            onClick={close}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors z-10"
            aria-label="Previous"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="relative max-w-5xl w-full mx-16 sm:mx-24"
            style={{ maxHeight: "85vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={activeIdx}
              src={images[activeIdx].src}
              alt={images[activeIdx].label}
              width={0}
              height={0}
              sizes="90vw"
              className="w-full h-auto max-h-[82vh] object-contain rounded-xl shadow-2xl"
            />
            {/* Label */}
            {images[activeIdx].label && (
              <p className="text-center text-white/80 text-xs sm:text-sm mt-3 font-medium tracking-wide">
                {images[activeIdx].label}
              </p>
            )}
            {/* Counter */}
            <p className="text-center text-white/50 text-xs mt-1">
              {activeIdx + 1} / {images.length}
            </p>
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors z-10"
            aria-label="Next"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}

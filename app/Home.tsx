"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { projects } from "./data/projects";
import AnimatedProjectCard from "./components/AnimatedProjectCard";

const ParallaxGallerySection = dynamic(
  () => import("./components/ParallaxGallery"),
  { ssr: false }
);

const badges = [
  { 
    icon: (
      <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6.75h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
      </svg>
    ), 
    label: "Part of Dholera", 
    sub: "Smart City" 
  },
  { 
    icon: (
      <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.412 15.655L9.75 21.75l3.745-4.012M9.257 13.5H3.75l2.659-2.849m2.048-2.151L14.25 2.25l-2.25 7.5h5.5l-2.659 2.849m-2.048 2.151L9.75 21.75" />
      </svg>
    ), 
    label: "Excellent", 
    sub: "Connectivity" 
  },
  { 
    icon: (
      <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5-1.5l-3-1m-3.145-3.145l1.5-1.455M12.75 3.545L4.5 6.545m0 0v14.455M21 21H3.75" />
      </svg>
    ), 
    label: "Modern", 
    sub: "Amenities" 
  },
  { 
    icon: (
      <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.5 4.5L21.75 7M21.75 7h-5.25M21.75 7v5.25" />
      </svg>
    ), 
    label: "High Growth", 
    sub: "Potential" 
  },
];

const highlights = [
  "24/7 Security",
  "Clear Legal Titles",
  "CCTV Surveillance",
  "Gated Community",
];

const gallery1Slides = [
  { label: "EXTERIOR", image: "/micro1.jpg" },
  { label: "EXTERIOR", image: "/image copy 10.png" },
  { label: "ENTRANCE", image: "/page-1.jpg" },
  { label: "LIFESTYLE", image: "/way1.jpg" },
  { label: "LIFESTYLE", image: "/Dholera International Airport Poster.png" },
];

export default function Home() {
  return (
    <section className="w-full font-sans m-0 p-0">

      {/* ── Hero Section (YouTube Video) ── */}
      <div className="relative w-full overflow-hidden mt-16 sm:mt-20 bg-black"
        style={{ height: 'calc(100svh - 4rem)' }}
      >
        <iframe
          src="https://www.youtube.com/embed/YIAZ7DmjHD8?autoplay=1&mute=1&loop=1&playlist=YIAZ7DmjHD8&controls=0&showinfo=0&rel=0&modestbranding=1"
          allow="autoplay; encrypted-media"
          allowFullScreen
          style={{
            border: 'none',
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '100vw',
            height: '56.25vw',
            minHeight: '100%',
            minWidth: '177.78vh',
            transform: 'translate(-50%, -50%)',
            filter: 'brightness(1.1)',
          }}
        />
      </div>

      {/* ── Latest Launch banner ── */}
      <div className="bg-white py-8 sm:py-28 px-4 sm:px-6 flex flex-col items-center text-center border-b border-gray-100">
        <div className="w-full max-w-7xl flex justify-end mb-4 sm:mb-6">
          <span className="text-[9px] sm:text-[10px] text-gray-400 tracking-[0.2em] uppercase">
            Offer valid till 15<sup>th</sup> Dec 2026
          </span>
        </div>
        <p className="text-[#3d3d3d] text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.35em] uppercase font-medium mb-3 sm:mb-4">
          Latest Launch
        </p>
        <h2 className="text-[#b8923e] text-2xl sm:text-3xl md:text-4xl font-light tracking-[0.1em] sm:tracking-[0.15em] uppercase mb-6 sm:mb-10">
          Greenz Residences by Indumaa
        </h2>
      </div>

      {/* ── Parallax Gallery ── */}
      <ParallaxGallerySection slides={gallery1Slides} />

      {/* ── Dholera Smart City Projects ── */}
      <div className="bg-white py-12 sm:py-20 px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-10 sm:mb-14 animate-fade-in-up">
          <p className="text-[#b03570] text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase mb-2">
            INDIA&apos;S FIRST DHOLERA SMART CITY
          </p>
          <h2 className="text-[#0d1b2e] text-2xl sm:text-3xl md:text-4xl font-extrabold">
            Dholera Smart City Projects
          </h2>
        </div>

        <div className="max-w-7xl mx-auto px-0">
          {projects.map((project, i) => (
            <AnimatedProjectCard
              key={project.num}
              project={project}
              index={i}
              isLast={i === projects.length - 1}
            />
          ))}
        </div>
      </div>

      {/* ── Highlights bar ── */}
      <div className="bg-[#0d1b2e] grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/10">
        {highlights.map((h) => (
          <div key={h} className="flex items-center justify-center py-3 px-2 text-center">
            <span className="text-[#c9a84c] text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase">
              {h}
            </span>
          </div>
        ))}
      </div>

      {/* ── Live | Invest | Grow badges ── */}
      <div className="bg-[#f8fafc] py-10 sm:py-14 px-4 sm:px-6">
        <div className="flex items-center justify-center gap-3 sm:gap-6 mb-8 sm:mb-10">
          <div className="flex-1 h-px bg-gray-200" />
          <h2 className="text-[#0d2a4e] text-sm sm:text-lg font-extrabold tracking-[0.15em] sm:tracking-[0.25em] uppercase whitespace-nowrap">
            Live <span className="text-[#b03570]">|</span> Invest <span className="text-[#b03570]">|</span> Grow
          </h2>
          <div className="flex-1 h-px bg-gray-200" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-4xl mx-auto">
          {badges.map((b) => (
            <div
              key={b.label}
              className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 py-5 sm:py-7 px-3"
            >
              <div className="p-2.5 bg-[#fdf4f8] rounded-lg">
                {b.icon}
              </div>
              <div className="text-center">
                <span className="block text-[#0d2a4e] text-[11px] sm:text-xs font-bold uppercase tracking-wide mb-0.5">{b.label}</span>
                <span className="block text-gray-500 text-[10px] sm:text-xs">{b.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Overview cards ── */}
      <div className="bg-[#f8fafc] grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 px-4 sm:px-8 lg:px-20 pb-8 sm:pb-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-8 hover:shadow-lg transition-all duration-300">
          <div className="w-10 h-1 bg-[#b03570] rounded-full mb-4" />
          <h3 className="text-[#0d2a4e] text-base sm:text-xl font-extrabold mb-3">
            Designed for life, work and play
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Dholera SIR is planned as a world-class city where life, work and play come
            together. Well connected to the rest of India and the world, the region aims
            to support clean, green and sustainable urban development. Large land parcels
            are intended to accommodate major manufacturing units, with a focus on
            non-polluting industries.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-8 hover:shadow-lg transition-all duration-300">
          <div className="w-10 h-1 bg-[#b03570] rounded-full mb-4" />
          <h3 className="text-[#0d2a4e] text-base sm:text-xl font-extrabold mb-3">
            Built for business and innovation
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Dholera SIR aims to welcome businesses from across India and around the world.
            Measures to support ease of doing business include single-window clearance and
            the allotment of government land with guaranteed titles. The city is being
            developed as a hub for innovation and a strategic location for businesses to grow.
          </p>
        </div>
      </div>

      {/* ── Why Invest section ── */}
      <div className="bg-white px-4 sm:px-8 lg:px-20 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

          {/* Left */}
          <div>
            <p className="text-[#b03570] text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-3">
              Investment Opportunity
            </p>
            <h2 className="text-[#0d1b2e] text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
              Why Invest in <span className="text-[#b03570]">Dholera</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xl">
              Dholera SIR — the world&apos;s biggest Special Investment Region and a part of the
              DMIC. The first planned SMART CITY with a total area of 920 sq.km.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[
                { title: "Price Appreciation", desc: "Development ongoing till 2040 — very high scope of appreciation." },
                { title: "Rental Income", desc: "High job creation means high demand for residential property." },
                { title: "Job / Business", desc: "Multiple opportunities in the upcoming largest Smart City of India." },
                { title: "Major USPs", desc: "Excellent Connectivity, World-Class Infrastructure and Efficient Governance." },
              ].map((card) => (
                <div key={card.title} className="bg-[#fdf4f8] rounded-xl p-4 border border-[#b03570]/10">
                  <h4 className="text-[#0d2a4e] text-xs font-bold uppercase tracking-wide mb-1">{card.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="bg-white rounded-2xl p-5 sm:p-8 shadow-lg border border-gray-100">
            <h2 className="text-[#0d2a4e] text-xl sm:text-2xl font-extrabold mb-5">
              Why Invest in <span className="text-[#b03570]">Plots and Villas</span>
            </h2>
            <ul className="space-y-3 mb-6">
              {[
                "Strategically located near Dholera SIR boundary.",
                "Club House with modern amenities and Banquet.",
                "Indoor and outdoor sports amenities.",
                "Vastu compliant Project.",
                "Well connected to Railway Station, Airport and Highways.",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-600 text-sm">
                  <div className="w-5 h-5 rounded-full bg-[#fdf4f8] flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-[#b03570]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
              <Image src="/villas.png" alt="Modern villas" fill className="object-cover" />
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}

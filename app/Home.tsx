"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { projects } from "./data/projects";

const ParallaxGallerySection = dynamic(
  () => import("./components/ParallaxGallery"),
  { ssr: false }
);

const badges = [
  { icon: "🏙️", label: "Part of Dholera", sub: "Smart City" },
  { icon: "🛣️", label: "Excellent", sub: "Connectivity" },
  { icon: "🏗️", label: "Modern", sub: "Amenities" },
  { icon: "📈", label: "High Growth", sub: "Potential" },
];

const highlights = [
  "24/7 Security",
  "Clear Legal Titles",
  "CCTV Surveillance",
  "Gated Community",
];

const gallery1Slides = [
  { label: "EXTERIOR", image: "/micro1.jpg" },
  { label: "ENTRANCE", image: "/page-1.jpg" },
  { label: "LIFESTYLE", image: "/way1.jpg" },
  { label: "LIFESTYLE", image: "/airport_page-0001.jpg" },
];

export default function Home() {
  return (
    <section className="w-full font-sans m-0 p-0">

      {/* ── Hero Section (YouTube Video) ── */}
      <div className="relative w-full overflow-hidden mt-16 sm:mt-20 h-[50vh] sm:h-[calc(100dvh-4rem)] lg:h-[calc(100dvh-5rem)] bg-black">
        <iframe
          src="https://www.youtube.com/embed/YIAZ7DmjHD8?autoplay=1&mute=1&loop=1&playlist=YIAZ7DmjHD8&controls=0&showinfo=0&rel=0&modestbranding=1&enablejsapi=1&origin=https://dholera-website.vercel.app"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="video-background"
          style={{
            filter: 'brightness(1.1)',
          }}
        />
        {/* Overlay to catch clicks */}
        <div className="absolute inset-0 z-10 bg-black/5" />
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
      <div className="bg-white py-12 sm:py-20 px-4 sm:px-8 lg:px-20">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-[#b03570] text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase mb-2">
            INDIA&apos;S FIRST DHOLERA SMART CITY
          </p>
          <h2 className="text-[#0d1b2e] text-2xl sm:text-3xl md:text-4xl font-extrabold">
            Dholera Smart City Projects
          </h2>
        </div>

        <div className="max-w-6xl mx-auto px-4">
          {projects.map((project, i) => {
            const isBlue = project.num === "01" || project.num === "02" || project.num === "03"; // Apply blue theme if needed, or based on image 2
            const accentColor = i % 2 === 0 ? "#2563eb" : "#2563eb"; // Using blue like image 2
            const lightAccent = i % 2 === 0 ? "#2563eb1a" : "#2563eb1a";

            return (
              <div key={project.num} className="relative flex flex-col md:grid md:grid-cols-[1fr_120px_1fr] items-center gap-0 mb-20">

                {/* Vertical Line — absolute background */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-100 -translate-x-1/2 z-0" />

                {/* Left Side */}
                <div className={`w-full z-10 ${project.flip ? "md:order-3" : "md:order-1"}`}>
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 500px"
                    />
                  </div>
                </div>

                {/* Center — Number Circle */}
                <div className="md:order-2 flex flex-col items-center justify-center self-stretch z-20">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl border-4 border-white text-white font-bold text-xl"
                    style={{ backgroundColor: accentColor }}
                  >
                    {project.num}
                  </div>
                  {/* Smaller dot below for timeline feel */}
                  {i < projects.length - 1 && (
                    <div className="mt-8 w-4 h-4 rounded-full border-2 border-blue-400 bg-white hidden md:block" />
                  )}
                </div>

                {/* Right Side — Text Content */}
                <div className={`w-full flex flex-col justify-center px-4 md:px-10 py-6 md:py-0 z-10 text-left items-start ${project.flip ? "md:order-1" : "md:order-3"}`}>
                  <h3 className="text-[#0d1b2e] text-2xl md:text-3xl font-extrabold mb-4 leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-[#5a5a5a] text-sm md:text-base leading-relaxed mb-6 font-medium max-w-lg">
                    {project.desc}
                  </p>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-3 bg-[#2563eb] text-white text-sm font-bold tracking-widest uppercase px-8 py-3.5 rounded-lg shadow-md hover:bg-[#1d4ed8] hover:shadow-lg transition-all group"
                  >
                    READ MORE
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>

              </div>
            );
          })}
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
      <div className="bg-[#f0f4f8] py-8 px-4 sm:px-6">
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-6 sm:mb-8">
          <div className="flex-1 h-px bg-[#c9a84c]/40" />
          <h2 className="text-[#0d2a4e] text-sm sm:text-lg font-bold tracking-[0.2em] sm:tracking-[0.25em] uppercase whitespace-nowrap">
            Live &nbsp;|&nbsp; Invest &nbsp;|&nbsp; Grow
          </h2>
          <div className="flex-1 h-px bg-[#c9a84c]/40" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto">
          {badges.map((b) => (
            <div
              key={b.label}
              className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 py-4 sm:py-5 px-2 sm:px-3"
            >
              <span className="text-2xl sm:text-3xl">{b.icon}</span>
              <span className="text-[#0d2a4e] text-[11px] sm:text-xs font-bold text-center leading-tight">
                {b.label}
              </span>
              <span className="text-[#6b6b6b] text-[10px] sm:text-xs text-center">{b.sub}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Overview cards ── */}
      <div className="bg-[#f0f4f8] grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 px-4 sm:px-6 pb-8 sm:pb-10">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sm:p-6">
          <div className="w-8 h-0.5 bg-[#c9a84c] mb-4" />
          <h3 className="text-[#0d2a4e] text-base sm:text-lg font-bold mb-3">
            Designed for life, work and play
          </h3>
          <p className="text-[#5a5a5a] text-sm leading-relaxed">
            Dholera SIR is planned as a world-class city where life, work and play come
            together. Well connected to the rest of India and the world, the region aims
            to support clean, green and sustainable urban development. Large land parcels
            are intended to accommodate major manufacturing units, with a focus on
            non-polluting industries.
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sm:p-6">
          <div className="w-8 h-0.5 bg-[#c9a84c] mb-4" />
          <h3 className="text-[#0d2a4e] text-base sm:text-lg font-bold mb-3">
            Built for business and innovation
          </h3>
          <p className="text-[#5a5a5a] text-sm leading-relaxed">
            Dholera SIR aims to welcome businesses from across India and around the world.
            Measures to support ease of doing business include single-window clearance and
            the allotment of government land with guaranteed titles. The city is being
            developed as a hub for innovation and a strategic location for businesses to grow.
          </p>
        </div>
      </div>

      {/* ── Why Invest section ── */}
      <div className="bg-[#f0f4f8] grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 px-4 sm:px-6 py-8 sm:py-10">
        <div>
          <h2 className="text-[#0d2a4e] text-2xl sm:text-3xl font-extrabold mb-1">
            Why Invest in Dholera
          </h2>
          <h3 className="text-[#c9a84c] text-base sm:text-lg font-bold mb-4">
            It&apos;s a Dream Investment!
          </h3>
          <p className="text-[#3d3d3d] text-sm leading-relaxed mb-4">
            Dholera SIR — the world&apos;s biggest Special Investment Region and a part of the
            DMIC. The first planned SMART CITY with a total area of 920 sq.km and
            Development Area 422 sq.km.
          </p>
          <p className="text-[#3d3d3d] text-sm leading-relaxed mb-6 sm:mb-8">
            Dholera SIR advocates its supremacy in terms of investment opportunity and
            development prospective. With world-class infrastructure, connectivity and
            growth plan, it will be an ideal place to dwell as well as invest.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { icon: "🏘️", title: "Price Appreciation", desc: "Development ongoing till 2040 — very high scope of appreciation." },
              { icon: "🏦", title: "Rental Income", desc: "High job creation means high demand for residential property." },
              { icon: "📊", title: "Job / Business", desc: "Multiple opportunities in the upcoming largest Smart City of India." },
              { icon: "📈", title: "Major USPs", desc: "Excellent Connectivity, World-Class Infrastructure and Efficient Governance." },
            ].map((card) => (
              <div key={card.title} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl sm:text-2xl">{card.icon}</span>
                  <span className="text-[#0d2a4e] text-[10px] sm:text-xs font-bold uppercase leading-tight">{card.title}</span>
                </div>
                <p className="text-[#5a5a5a] text-[11px] sm:text-xs leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[#0d2a4e] text-2xl sm:text-3xl font-extrabold mb-4 sm:mb-6">
            Why Invest in Plots and Villas
          </h2>
          <ul className="space-y-3 mb-6 sm:mb-8">
            {[
              "Strategically located near Dholera SIR boundary.",
              "Club House with modern amenities and Banquet.",
              "Indoor and outdoor sports amenities.",
              "Vastu compliant Project.",
              "Well connected to Railway Station, Airport and Highways.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-[#3d3d3d] text-sm">
                <span className="text-[#c9a84c] mt-1 text-xs leading-none flex-shrink-0">■</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/villas.png"
              alt="Modern villas"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

    </section>
  );
}

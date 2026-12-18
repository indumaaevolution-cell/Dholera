"use client";

import Image from "next/image";
import dynamic from "next/dynamic";

import FeaturedProjects from "./components/FeaturedProjects";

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

      {/* ── Hero Section (Video) ── */}
      <div className="relative w-full overflow-hidden mt-16 sm:mt-20 sm:h-[calc(100vh-5rem)]" style={{ aspectRatio: '16/9' }}>
        <video
          src="/patna-event.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </div>

      {/* ── Latest Launch banner ── */}
      <div className="bg-white py-8 sm:py-28 px-4 sm:px-6 flex flex-col items-center text-center border-b border-gray-100">
        <div className="w-full flex justify-end mb-4 sm:mb-6">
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

      {/* ── Parallax Gallery + FEATURED heading as last panel ── */}
      <ParallaxGallerySection slides={gallery1Slides} showFeaturedHeading={true} />

      {/* ── Featured Projects ── */}
      <FeaturedProjects />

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
        {/* Left */}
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

        {/* Right */}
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
              src="/villa-image.jpg"
              alt="Modern villas with city skyline"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-orange-200 via-green-100 to-blue-200 flex items-center justify-center">
              <span className="text-gray-400 text-sm">Villa Image</span>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

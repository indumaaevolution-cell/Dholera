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
      <div className="bg-[#f8fafc] py-12 px-4 sm:px-6">
        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="flex-1 h-px bg-gray-200" />
          <h2 className="text-[#0d2a4e] text-base sm:text-xl font-extrabold tracking-[0.2em] sm:tracking-[0.3em] uppercase whitespace-nowrap">
            Live <span className="text-blue-600">|</span> Invest <span className="text-blue-600">|</span> Grow
          </h2>
          <div className="flex-1 h-px bg-gray-200" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {badges.map((b) => (
            <div
              key={b.label}
              className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col items-center gap-3 py-6 sm:py-8 px-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                {typeof b.icon === 'string' ? (
                  <span className="text-2xl sm:text-3xl">{b.icon}</span>
                ) : (
                  <div className="group-hover:text-white">
                    {b.icon}
                  </div>
                )}
              </div>
              <div className="text-center">
                <span className="block text-[#0d2a4e] text-xs sm:text-sm font-bold uppercase tracking-wide mb-1">
                  {b.label}
                </span>
                <span className="block text-gray-500 text-[10px] sm:text-xs font-medium">{b.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Overview cards ── */}
      <div className="bg-[#f8fafc] grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 px-4 sm:px-8 lg:px-20 pb-12 sm:pb-20">
        <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 p-8 hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-1 bg-blue-600 rounded-full mb-6" />
          <h3 className="text-[#0d2a4e] text-xl sm:text-2xl font-extrabold mb-4">
            Designed for life, work and play
          </h3>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Dholera SIR is planned as a world-class city where life, work and play come
            together. Well connected to the rest of India and the world, the region aims
            to support clean, green and sustainable urban development. Large land parcels
            are intended to accommodate major manufacturing units, with a focus on
            non-polluting industries.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 p-8 hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-1 bg-blue-600 rounded-full mb-6" />
          <h3 className="text-[#0d2a4e] text-xl sm:text-2xl font-extrabold mb-4">
            Built for business and innovation
          </h3>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Dholera SIR aims to welcome businesses from across India and around the world.
            Measures to support ease of doing business include single-window clearance and
            the allotment of government land with guaranteed titles. The city is being
            developed as a hub for innovation and a strategic location for businesses to grow.
          </p>
        </div>
      </div>

      {/* ── Why Invest section ── */}
      <div className="bg-white px-4 sm:px-8 lg:px-20 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="inline-block px-4 py-1 bg-blue-50 rounded-full mb-4">
              <p className="text-blue-600 text-[10px] sm:text-xs font-bold tracking-widest uppercase">
                Investment Opportunity
              </p>
            </div>
            <h2 className="text-[#0d1b2e] text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
              Why Invest in <span className="text-blue-600">Dholera</span>
            </h2>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
              Dholera SIR — the world&apos;s biggest Special Investment Region and a part of the
              DMIC. The first planned SMART CITY with a total area of 920 sq.km.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { 
                  icon: (
                    <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.5 4.5L21.75 7M21.75 7h-5.25M21.75 7v5.25" />
                    </svg>
                  ),
                  title: "Price Appreciation", 
                  desc: "Development ongoing till 2040 — very high scope of appreciation." 
                },
                { 
                  icon: (
                    <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.546 1.16 3.696 1.16 5.242 0l.879-.659M9.75 8.182l.879-.659c1.546-1.16 3.696-1.16 5.242 0l.879.659M12 3v3m0 12v3" />
                    </svg>
                  ),
                  title: "Rental Income", 
                  desc: "High job creation means high demand for residential property." 
                },
                { 
                  icon: (
                    <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .414-.336.75-.75.75H4.5a.75.75 0 01-.75-.75v-4.25m16.5 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 14.15m17.25 0V8.25a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 8.25v5.9m17.25 0h-16.5" />
                    </svg>
                  ),
                  title: "Job / Business", 
                  desc: "Multiple opportunities in the upcoming largest Smart City of India." 
                },
                { 
                  icon: (
                    <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                    </svg>
                  ),
                  title: "Major USPs", 
                  desc: "Excellent Connectivity, World-Class Infrastructure and Efficient Governance." 
                },
              ].map((card) => (
                <div key={card.title} className="bg-[#f8fafc] rounded-2xl p-5 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-blue-100 group">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    {card.icon}
                  </div>
                  <h4 className="text-[#0d2a4e] text-sm font-bold uppercase tracking-wide mb-2">{card.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-50 rounded-full -z-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-50 rounded-full -z-10" />
            
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-gray-100">
              <h2 className="text-[#0d2a4e] text-2xl sm:text-3xl font-extrabold mb-8">
                Why Invest in <span className="text-blue-600">Plots and Villas</span>
              </h2>
              <ul className="space-y-4 mb-10">
                {[
                  "Strategically located near Dholera SIR boundary.",
                  "Club House with modern amenities and Banquet.",
                  "Indoor and outdoor sports amenities.",
                  "Vastu compliant Project.",
                  "Well connected to Railway Station, Airport and Highways.",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-4 text-gray-600 text-sm sm:text-base">
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-lg group">
                <Image
                  src="/villas.png"
                  alt="Modern villas"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

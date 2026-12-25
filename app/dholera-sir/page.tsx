import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Dholera SIR — India's First Greenfield Smart City",
  description: "Learn about Dholera Special Investment Region (DSIR), India's first greenfield smart city with world-class infrastructure and investment opportunities.",
};

const highlights = [
  {
    title: "Investment High Growth Potential",
    desc: "Land prices in Dholera have been appreciating consistently as infrastructure development accelerates toward 2026-2040.",
  },
  {
    title: "Future-Ready Infrastructure",
    desc: "72-km underground utility corridor, wide arterial roads, 24x7 power supply and smart governance systems.",
  },
  {
    title: "Strategic Location",
    desc: "Located between Ahmedabad and Bhavnagar, within the Delhi-Mumbai Industrial Corridor (DMIC).",
  },
  {
    title: "Government Backed Project",
    desc: "Funded and supported by the Government of India and Government of Gujarat under the National Smart Cities Mission.",
  },
];

const infraCards = [
  { icon: "✈️", label: "Dholera International Airport" },
  { icon: "🛣️", label: "Ahmedabad–Dholera Expressway" },
  { icon: "🚇", label: "Metro Rail Connectivity" },
  { icon: "🏭", label: "Tata Semiconductor Plant" },
  { icon: "⚡", label: "Ultra Mega Solar Park" },
  { icon: "🏗️", label: "Dedicated Freight Corridor" },
];

export default function DholeraSirPage() {
  return (
    <main className="min-h-screen bg-white font-sans">

      {/* ── Hero Section ── */}
      <div className="pt-20 sm:pt-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-8 sm:py-10">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">

            {/* Left — image */}
            <div className="w-full lg:w-[48%] flex-shrink-0">
              <div className="rounded-2xl overflow-hidden shadow-xl h-full" style={{ minHeight: '340px', maxHeight: '500px' }}>
                <Image
                  src="/image copy 9.png"
                  alt="Dholera Smart City"
                  width={0}
                  height={0}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>

            {/* Right — content */}
            <div className="flex-1 flex flex-col justify-center">
              <h1 className="text-[#0d1b2e] text-lg sm:text-xl md:text-2xl font-extrabold mb-3 leading-tight">
                Dholera Smart City – India&apos;s First Greenfield Smart City
              </h1>
              <p className="text-[#444] text-xs sm:text-sm leading-relaxed mb-4">
                Dholera Smart City is India&apos;s first Greenfield Smart City, located in the Dholera Special
                Investment Region (DSIR), Gujarat. Spread across 920 sq. km, it is being developed under
                the Delhi-Mumbai Industrial Corridor (DMIC) as a world-class hub for manufacturing,
                technology, logistics, and real estate investment. The city features smart infrastructure,
                including the City Integrated Operations Centre (CIOC), a 72-km underground utility
                corridor, wide roads, intelligent traffic systems, and sustainable urban planning. Major
                infrastructure projects such as the Ahmedabad-Dholera Expressway, Dholera International
                Airport, Dedicated Freight Corridor, and Ultra Mega Solar Park are driving rapid growth and
                improving connectivity. With landmark developments like the Tata Semiconductor Plant
                and strong support from the Government of India and the Government of Gujarat, Dholera
                is emerging as one of India&apos;s most promising destinations for industrial growth and
                property investment. Its modern infrastructure, strategic location, and long-term
                development potential make Dholera Smart City an ideal choice for investors, businesses,
                and future residents.
              </p>

              {/* Two highlight points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <div>
                  <h3 className="text-[#0d1b2e] text-sm font-extrabold leading-tight mb-1">
                    Investment High Growth Potential
                  </h3>
                </div>
                <div>
                  <h3 className="text-[#0d1b2e] text-sm font-extrabold leading-tight mb-1">
                    Future-Ready Infrastructure Strategic Location
                  </h3>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#b03570] text-white text-xs font-bold tracking-widest uppercase px-8 py-4 hover:bg-[#92295d] transition-colors"
              >
                KNOW MORE ABOUT DHOLERA
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 12h14" />
                </svg>
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* ── Key Infrastructure ── */}
      <div className="bg-[#f8f5ed] py-12 sm:py-16 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[#b03570] text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase mb-2">
              ONGOING DEVELOPMENT
            </p>
            <h2 className="text-[#0d1b2e] text-xl sm:text-2xl md:text-3xl font-extrabold">
              Key Infrastructure Projects
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
            {infraCards.map((card) => (
              <div key={card.label} className="bg-white rounded-xl p-5 sm:p-6 shadow-sm border border-gray-100 flex items-center gap-4">
                <span className="text-2xl sm:text-3xl flex-shrink-0">{card.icon}</span>
                <span className="text-[#0d1b2e] text-xs sm:text-sm font-bold leading-tight">{card.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Why Invest Highlights ── */}
      <div className="bg-white py-12 sm:py-16 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[#b03570] text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase mb-2">
              WHY DHOLERA
            </p>
            <h2 className="text-[#0d1b2e] text-xl sm:text-2xl md:text-3xl font-extrabold">
              Why Invest in Dholera SIR?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {highlights.map((h, i) => (
              <div key={i} className="border-l-4 border-[#b03570] bg-[#fdf4f8] px-5 py-5 rounded-r-xl">
                <h3 className="text-[#0d1b2e] text-sm sm:text-base font-extrabold mb-2">{h.title}</h3>
                <p className="text-[#555] text-xs sm:text-sm leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Stats Banner ── */}
      <div className="bg-[#0d1b2e] py-10 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { value: "920 sq km", label: "Total Area" },
            { value: "422 sq km", label: "Development Area" },
            { value: "2M+", label: "Future Residents" },
            { value: "800K+", label: "Jobs by 2040" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-[#b03570] text-2xl sm:text-3xl font-extrabold mb-1">{s.value}</p>
              <p className="text-white/70 text-xs sm:text-sm font-medium uppercase tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA Section ── */}
      <div className="bg-white py-12 sm:py-16 px-4 text-center">
        <h2 className="text-[#0d1b2e] text-xl sm:text-2xl md:text-3xl font-extrabold mb-4">
          Ready to Invest in Dholera?
        </h2>
        <p className="text-[#555] text-sm sm:text-base max-w-xl mx-auto mb-8">
          Explore government-approved residential and commercial plots near Dholera&apos;s key infrastructure zones with Indumaa Evolution.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/#projects"
            className="inline-flex items-center justify-center gap-2 bg-[#b03570] text-white text-xs font-bold tracking-widest uppercase px-8 py-4 hover:bg-[#92295d] transition-colors"
          >
            VIEW ALL PROJECTS
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 border-2 border-[#0d1b2e] text-[#0d1b2e] text-xs font-bold tracking-widest uppercase px-8 py-4 hover:bg-[#0d1b2e] hover:text-white transition-colors"
          >
            CONTACT US
          </Link>
        </div>
      </div>

    </main>
  );
}

import Image from "next/image";

const news = [
  {
    date: "13 Nov, 2026",
    title: "Dholera SIR receives major infrastructure boost from central government funds",
    image: "/news1.jpg",
    bg: "from-slate-700 via-slate-600 to-slate-800",
  },
  {
    date: "26 Aug, 2026",
    title: "Indumaa Evolution makes Dholera homeownership easier with zero down payment",
    image: "/news2.jpg",
    bg: "from-blue-700 via-sky-600 to-blue-900",
  },
  {
    date: "3 Jun, 2026",
    title: "Dholera SIR expands investor outreach to boost smart city real estate access",
    image: "/news3.jpg",
    bg: "from-red-600 via-rose-500 to-red-800",
  },
  {
    date: "3 Jun, 2026",
    title: "Indumaa Evolution to host 'One Day Only' Mega property sale in Dholera on May 16",
    image: "/news4.jpg",
    bg: "from-gray-800 via-gray-700 to-gray-900",
  },
];

function CalendarIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-[#b8923e] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <rect x="3" y="4" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export default function NewsEvents() {
  return (
    <section id="news" className="w-full bg-[#f7f1e4] font-sans py-6 sm:py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-block px-4 py-1 bg-blue-50 rounded-full mb-3">
            <p className="text-blue-600 text-[10px] sm:text-xs font-bold tracking-widest uppercase">
              Latest Blogs
            </p>
          </div>
          <h2 className="text-[#0f172a] text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            News &amp; <span className="text-blue-600">Events</span>
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {news.map((item) => (
            <a
              key={item.title}
              href="#"
              className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Image Container */}
              <div className={`relative w-full h-48 sm:h-56 bg-gradient-to-br ${item.bg} flex-shrink-0 overflow-hidden`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
                <div className="absolute top-4 left-4">
                   <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-sm">
                      <CalendarIcon />
                      <span className="text-[#0f172a] text-[10px] font-bold tracking-wide uppercase">{item.date}</span>
                   </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-3 flex-1">
                <p className="text-[#0f172a] text-sm sm:text-base leading-relaxed font-bold group-hover:text-blue-600 transition-colors duration-300">
                  {item.title}
                </p>
                <div className="mt-auto pt-4 flex items-center text-blue-600 text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  Read Article
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* View More button */}
        <div className="flex justify-center">
          <a
            href="#"
            className="group relative inline-flex items-center gap-4 bg-[#0f172a] text-white text-xs font-bold tracking-[0.2em] uppercase px-10 py-5 rounded-2xl hover:bg-blue-600 transition-all duration-300 shadow-xl overflow-hidden"
          >
            <span className="relative z-10">View All News</span>
            <svg className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}

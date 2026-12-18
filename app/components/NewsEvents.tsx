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
    <section className="w-full bg-[#f7f7f7] font-sans py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">

          <div className="text-center mb-8 sm:mb-12">
          <p className="text-[#9a8060] text-[10px] sm:text-xs font-semibold tracking-[0.3em] sm:tracking-[0.35em] uppercase mb-2 sm:mb-3">
            Latest Blogs
          </p>
          <h2 className="text-[#b8923e] text-2xl sm:text-3xl md:text-4xl font-light tracking-[0.1em] sm:tracking-[0.12em] uppercase">
            News &amp; Events
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10 sm:mb-12">
          {news.map((item) => (
            <a
              key={item.title}
              href="#"
              className="group flex flex-col bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              {/* Image */}
              <div className={`relative w-full h-36 sm:h-44 bg-gradient-to-br ${item.bg} flex-shrink-0`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col gap-2 flex-1">
                <div className="flex items-center gap-1.5">
                  <CalendarIcon />
                  <span className="text-[#9a8060] text-[11px] tracking-wide">{item.date}</span>
                </div>
                <p className="text-[#2d2d2d] text-xs leading-relaxed font-medium group-hover:text-[#b8923e] transition-colors">
                  {item.title}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* View More button */}
        <div className="flex justify-center">
          <a
            href="#"
            className="bg-[#b8923e] text-white text-xs font-semibold tracking-[0.25em] uppercase px-16 py-4 hover:bg-[#a07d35] transition-colors"
          >
            View More
          </a>
        </div>

      </div>
    </section>
  );
}

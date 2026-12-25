import Image from "next/image";

export default function FounderSection() {
  return (
    <section id="about" className="w-full bg-[#fcf9f2] py-16 sm:py-24 px-6 sm:px-10 border-y border-[#d6c89a]/30 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-[#b8923e]/5 rounded-full blur-3xl -mr-32 -mt-32 sm:-mr-48 sm:-mt-48" />

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 sm:gap-16 relative z-10">

        {/* ── Left: Portrait image ── */}
        <div className="relative flex-shrink-0 w-full max-w-[300px] sm:max-w-[360px] aspect-[3/4] sm:h-[460px] rounded-2xl overflow-hidden shadow-xl bg-white p-2 group mx-auto lg:mx-0">
          <div className="relative w-full h-full rounded-xl overflow-hidden">
            <Image
              src="/founder.jpg"
              alt="Founder portrait"
              fill
              className="object-cover object-top group-hover:scale-110 transition-transform duration-1000 ease-in-out"
              sizes="(max-width: 768px) 100vw, 360px"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>

          {/* "The 1% Man" badge */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 bg-[#e82222] text-white rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 text-center shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <span className="block text-[8px] sm:text-[9px] font-medium uppercase tracking-wider opacity-90 font-montserrat">The</span>
            <span className="block text-2xl sm:text-3xl font-black leading-none my-0.5 font-serif">1%</span>
            <span className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-widest font-montserrat">Man</span>
          </div>
        </div>

        {/* ── Right: Text ── */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 flex-1 max-w-xl">
          <div className="flex flex-col items-center lg:items-start gap-2">
            <div className="w-12 h-[1px] bg-[#b8923e] mb-2" />
            <p className="text-[#b8923e] text-xs font-medium tracking-[0.3em] sm:tracking-[0.4em] uppercase font-montserrat italic">
              Founder 
            </p>
            <p className="text-[#866d4f] text-[9px] font-bold tracking-[0.2em] uppercase font-montserrat">
              Indumaa Evolution
            </p>
          </div>

          <h2 className="text-[#0d2a4e] text-3xl sm:text-5xl md:text-6xl font-light tracking-tight leading-tight sm:leading-[1] font-optima">
            Manish Singh   
          </h2>

          <div className="space-y-4">
            <p className="text-[#4a4a4a] text-sm sm:text-base leading-relaxed font-inter italic opacity-80">
              "Our mission is to make luxury real estate accessible to every hardworking individual through innovation and integrity."
            </p>
            <p className="text-[#666666] text-xs sm:text-sm leading-loose font-light max-w-lg font-inter">
              Leading with vision and excellence, Manish Singh has redefined real estate investment in Dholera SIR through the ground-breaking 1% payment ecosystem, empowering thousands to secure their future.
            </p>
          </div>
          <a
            href="#"
            className="group mt-2 flex items-center gap-4 bg-[#0d2a4e] text-white text-[9px] font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase px-8 sm:px-10 py-4 sm:py-5 rounded-full hover:bg-[#b8923e] transition-all duration-500 shadow-lg hover:shadow-xl font-montserrat w-full sm:w-auto justify-center"
          >
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all duration-500 group-hover:scale-110">
              <svg className="w-2 sm:w-2.5 h-2 sm:h-2.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4 4l16 8-16 8V4z" />
              </svg>
            </div>
            Explore Our Story
          </a>
        </div>

      </div>
    </section>
  );
}

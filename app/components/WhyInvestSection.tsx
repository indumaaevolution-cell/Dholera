export default function WhyInvestSection() {
  return (
    <section id="assist" className="w-full bg-[#f8fafc] font-sans py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* ── LEFT: Why Indumaa Evolution? ── */}
          <div className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100">
            <div className="inline-block px-4 py-1 bg-blue-50 rounded-full mb-6">
              <p className="text-blue-600 text-[10px] sm:text-xs font-bold tracking-widest uppercase">
                Expertise
              </p>
            </div>
            <h2 className="text-[#0f172a] text-3xl sm:text-4xl font-extrabold mb-10 tracking-tight">
              Why <span className="text-blue-600">Indumaa Evolution?</span>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-2 gap-6">
              {[
                { 
                  value: "0%", 
                  label: "INTEREST RATE", 
                  desc: "Flexible payment plans with no extra cost." 
                },
                { 
                  value: "1%", 
                  label: "PER MONTH", 
                  desc: "Easy installments for your dream property." 
                },
                { 
                  value: "80", 
                  label: "MONTHS PLAN", 
                  desc: "Long term payment convenience for investors." 
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-blue-600" stroke="currentColor" strokeWidth={2}>
                      <path d="M12 6v12m-3-2.818l.879.659c1.546 1.16 3.696 1.16 5.242 0l.879-.659M9.75 8.182l.879-.659c1.546-1.16 3.696-1.16 5.242 0l.879.659M12 3v3m0 12v3" />
                    </svg>
                  ),
                  label: "HIGH RETURNS",
                  desc: "Maximum ROI in Dholera Smart City."
                },
              ].map((item, i) => (
                <div key={i} className="group p-6 bg-[#f8fafc] rounded-2xl hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-blue-100">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    {"icon" in item ? item.icon : <span className="text-blue-600 font-extrabold text-xl group-hover:text-white">{item.value}</span>}
                  </div>
                  <h4 className="text-[#0f172a] text-xs font-bold uppercase tracking-wider mb-2">{item.label}</h4>
                  <p className="text-gray-500 text-[10px] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-6">
               {[
                 "Timely Delivery", "Prime Locations", "Luxury Furnishing", "40+ Amenities"
               ].map((feature) => (
                 <div key={feature} className="flex items-center gap-3 px-4 py-3 bg-blue-50/50 rounded-xl">
                    <div className="w-2 h-2 rounded-full bg-blue-600" />
                    <span className="text-[#0f172a] text-[11px] font-bold uppercase tracking-wide">{feature}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* ── RIGHT: Why Invest in Dholera? ── */}
          <div className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100">
            <div className="inline-block px-4 py-1 bg-blue-50 rounded-full mb-6">
              <p className="text-blue-600 text-[10px] sm:text-xs font-bold tracking-widest uppercase">
                Location
              </p>
            </div>
            <h2 className="text-[#0f172a] text-3xl sm:text-4xl font-extrabold mb-10 tracking-tight">
              Why <span className="text-blue-600">Invest in Dholera?</span>
            </h2>

            <div className="grid grid-cols-2 gap-6">
              {[
                {
                  icon: (
                    <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                  label: "Safest City",
                  desc: "Advanced security and smart governance."
                },
                {
                  icon: (
                    <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  ),
                  label: "Fast Growth",
                  desc: "India's fastest growing industrial hub."
                },
                {
                  icon: (
                    <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  ),
                  label: "Tax Free",
                  desc: "100% Tax-free income opportunities."
                },
                {
                  icon: (
                    <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  ),
                  label: "Connectivity",
                  desc: "Global connectivity via Air, Rail & Sea."
                },
              ].map((item, i) => (
                <div key={i} className="group p-6 bg-[#f8fafc] rounded-2xl hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-blue-100">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    {item.icon}
                  </div>
                  <h4 className="text-[#0f172a] text-xs font-bold uppercase tracking-wider mb-2">{item.label}</h4>
                  <p className="text-gray-500 text-[10px] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between p-6 bg-blue-600 rounded-2xl text-white shadow-xl shadow-blue-100">
               <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">Ownership</p>
                  <h4 className="text-lg font-extrabold">Freehold Property</h4>
               </div>
               <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

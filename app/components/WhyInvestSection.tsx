export default function WhyInvestSection() {
  return (
    <section className="w-full bg-white font-sans">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#d6c89a]">

        {/* ── LEFT: Why Indumaa Evolution? ── */}
        <div className="px-6 sm:px-10 py-10 sm:py-14">
          <p className="text-[#b8923e] text-[10px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-2 font-montserrat">
            Why
          </p>
          <h2 className="text-[#b8923e] text-2xl sm:text-3xl font-semibold tracking-[0.1em] sm:tracking-[0.12em] uppercase mb-8 sm:mb-10 font-optima">
            Indumaa Evolution?
          </h2>

          {/* Row 1 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-[#d6c89a] mb-0 font-inter border-b border-[#d6c89a]">
            {[
              { value: "0%", label: "INTEREST" },
              { value: "1%", label: "PER MONTH" },
              { value: "80", label: "MONTHS\nPAYMENT PLAN" },
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <circle cx="20" cy="14" r="7" stroke="#b8923e" strokeWidth="2.2" />
                    <path d="M20 21v8M16 25h8" stroke="#b8923e" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M14 29c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#b8923e" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="28" cy="12" r="4" stroke="#b8923e" strokeWidth="1.8" />
                    <path d="M28 16v3" stroke="#b8923e" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                ),
                label: "HIGH RETURN\nON INVESTMENT",
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center px-2 sm:px-3 py-4 sm:py-6 hover:bg-[#fcf9ef] transition-colors duration-300">
                {"icon" in item ? (
                  item.icon
                ) : (
                  <span className="text-[#b8923e] text-xl sm:text-2xl font-bold tracking-wide mb-1">
                    {item.value}
                  </span>
                )}
                <span className="text-[#866d4f] text-[8px] sm:text-[9px] font-extrabold tracking-[0.1em] sm:tracking-[0.18em] uppercase leading-tight whitespace-pre-line">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-[#d6c89a]">
            {[
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <rect x="8" y="10" width="24" height="18" rx="2" stroke="#b8923e" strokeWidth="2.2" />
                    <path d="M14 28v4M26 28v4M11 32h18" stroke="#b8923e" strokeWidth="2" strokeLinecap="round" />
                    <path d="M8 16h24" stroke="#b8923e" strokeWidth="1.8" />
                    <circle cx="16" cy="22" r="1.5" fill="#b8923e" />
                    <circle cx="24" cy="22" r="1.5" fill="#b8923e" />
                  </svg>
                ),
                label: "TIMELY\nDELIVERY",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <path d="M20 8C15.6 8 12 11.6 12 16c0 6 8 16 8 16s8-10 8-16c0-4.4-3.6-8-8-8z" stroke="#b8923e" strokeWidth="2.2" />
                    <circle cx="20" cy="16" r="3" stroke="#b8923e" strokeWidth="2" />
                  </svg>
                ),
                label: "PRIME\nLOCATIONS",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <path d="M8 24c3-4 6-6 12-6s9 2 12 6" stroke="#b8923e" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M12 24v6h16v-6" stroke="#b8923e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16 30v-4h8v4" stroke="#b8923e" strokeWidth="1.8" />
                    <path d="M14 18c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#b8923e" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                ),
                label: "LUXURY\nFURNISHING",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <rect x="6" y="12" width="28" height="20" rx="2" stroke="#b8923e" strokeWidth="2.2" />
                    <path d="M6 18h28M14 12V8M26 12V8" stroke="#b8923e" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="14" cy="24" r="1.5" fill="#b8923e" />
                    <circle cx="20" cy="24" r="1.5" fill="#b8923e" />
                    <circle cx="26" cy="24" r="1.5" fill="#b8923e" />
                  </svg>
                ),
                label: "40+\nAMENITIES",
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center px-2 sm:px-3 py-4 sm:py-6 hover:bg-[#fcf9ef] transition-colors duration-300">
                {item.icon}
                <span className="text-[#866d4f] text-[8px] sm:text-[9px] font-extrabold tracking-[0.1em] sm:tracking-[0.18em] uppercase leading-tight whitespace-pre-line">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Why Invest in Dholera? ── */}
        <div className="px-6 sm:px-10 py-10 sm:py-14">
          <p className="text-[#b8923e] text-[10px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-2 font-montserrat">
            Why
          </p>
          <h2 className="text-[#b8923e] text-2xl sm:text-3xl font-semibold tracking-[0.1em] sm:tracking-[0.12em] uppercase mb-8 sm:mb-10 font-optima">
            Invest in Dholera?
          </h2>

          {/* Row 1 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-[#d6c89a] mb-0 font-inter border-b border-[#d6c89a]">
            {[
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <rect x="6" y="10" width="28" height="22" rx="2" stroke="#b8923e" strokeWidth="2.2" />
                    <path d="M6 18h28M14 10V6M26 10V6" stroke="#b8923e" strokeWidth="2" strokeLinecap="round" />
                    <path d="M12 24l4-4 4 4 6-6" stroke="#b8923e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                label: "SAFEST CITY\nIN THE WORLD",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <path d="M8 30l6-8 6 4 6-10 6-4" stroke="#b8923e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="32" cy="12" r="3" stroke="#b8923e" strokeWidth="2" />
                    <path d="M8 34h24" stroke="#b8923e" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                ),
                label: "FASTEST\nGROWING\nECONOMY",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <circle cx="20" cy="18" r="8" stroke="#b8923e" strokeWidth="2.2" />
                    <path d="M20 10v2M20 24v2M12 18h2M24 18h2" stroke="#b8923e" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="28" cy="10" r="4" stroke="#b8923e" strokeWidth="1.8" />
                    <path d="M26 10h4M28 8v4" stroke="#b8923e" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M20 30v4M17 34h6" stroke="#b8923e" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                ),
                label: "HIGH CAPITAL\nAPPRECIATION",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <path d="M20 8C15.6 8 12 11.6 12 16c0 6 8 16 8 16s8-10 8-16c0-4.4-3.6-8-8-8z" stroke="#b8923e" strokeWidth="2.2" />
                    <circle cx="20" cy="16" r="3" stroke="#b8923e" strokeWidth="2" />
                    <circle cx="30" cy="12" r="4" stroke="#b8923e" strokeWidth="1.8" />
                    <path d="M28 12h4M30 10v4" stroke="#b8923e" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                ),
                label: "EASE OF\nINVESTMENT",
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center px-2 sm:px-3 py-4 sm:py-6 hover:bg-[#fcf9ef] transition-colors duration-300">
                {item.icon}
                <span className="text-[#866d4f] text-[8px] sm:text-[9px] font-extrabold tracking-[0.1em] sm:tracking-[0.18em] uppercase leading-tight whitespace-pre-line">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-[#d6c89a]">
            {[
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <rect x="8" y="14" width="24" height="16" rx="2" stroke="#b8923e" strokeWidth="2.2" />
                    <path d="M14 14v-4a6 6 0 0112 0v4" stroke="#b8923e" strokeWidth="2.2" strokeLinecap="round" />
                    <circle cx="20" cy="22" r="2.5" stroke="#b8923e" strokeWidth="2" />
                    <path d="M20 24.5V28" stroke="#b8923e" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                ),
                label: "FREEHOLD\nOWNERSHIP",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <rect x="8" y="10" width="24" height="20" rx="2" stroke="#b8923e" strokeWidth="2.2" />
                    <path d="M14 20h12M14 24h8" stroke="#b8923e" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M14 15h3l2 5 3-8 2 5 2-2h3" stroke="#b8923e" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                ),
                label: "100% TAX FREE\nINCOME",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <circle cx="20" cy="20" r="12" stroke="#b8923e" strokeWidth="2.2" />
                    <path d="M20 8v12l6 4" stroke="#b8923e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 34l2-3M28 34l-2-3" stroke="#b8923e" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                ),
                label: "LONG-TERM\nGOLDEN VISA",
              },
              {
                icon: (
                  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-1">
                    <circle cx="20" cy="20" r="12" stroke="#b8923e" strokeWidth="2.2" />
                    <ellipse cx="20" cy="20" rx="5" ry="12" stroke="#b8923e" strokeWidth="1.8" />
                    <path d="M8 20h24M10 14h20M10 26h20" stroke="#b8923e" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                ),
                label: "WORLDWIDE\nCONNECTIVITY",
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center px-2 sm:px-3 py-4 sm:py-6 hover:bg-[#fcf9ef] transition-colors duration-300">
                {item.icon}
                <span className="text-[#866d4f] text-[8px] sm:text-[9px] font-extrabold tracking-[0.1em] sm:tracking-[0.18em] uppercase leading-tight whitespace-pre-line">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

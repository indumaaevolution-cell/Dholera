"use client";

import { useState } from "react";

const reviews = [
  {
    name: "Benu Pathre",
    text: "As far as ROI goes, Indumaa Evolution is one of the most stable developers in Dholera. Their projects are positioned in high-liquidity areas, ensuring low vacancy rates. While the secondary market appreciation is steady rather than explosive, the rental yields are among the highest in the city. A solid choice for portfolio diversification.",
  },
  {
    name: "Ahmed Moscow",
    text: "An Honest Developer with Top-Notch Amenities. I've had a great experience with this developer. From the very beginning, their team was incredibly transparent, keeping every promise and communicating clearly about all details. The amenities in this building are exceptional. Plus, the convenience of being just a 1-minute walk from the metro station is unbeatable, making it easy to get around without any hassle. If you're looking for quality, honesty, and a great lifestyle, this developer is the one to trust!",
  },
  {
    name: "Priya Sharma",
    text: "Absolutely thrilled with my investment in Dholera! The team was professional and guided me through every step. The plots are well-planned and the infrastructure is world-class. I can already see the appreciation in value. Highly recommend Indumaa Evolution to anyone looking to invest in India's smartest city.",
  },
  {
    name: "Rahul Mehta",
    text: "Best investment decision I've made. The location is strategic, connectivity is excellent, and the team at Indumaa Evolution is always available to help. The legal titles are clear and the community is well-secured. Looking forward to great returns in the coming years.",
  },
  {
    name: "Sunita Verma",
    text: "I was skeptical at first about investing in Dholera, but after visiting the site and speaking with the team, I was completely convinced. The smart city infrastructure is impressive and the investment potential is unmatched. Great support team throughout the entire process.",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className="w-4 h-4 text-[#f5a623]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// Show 2 reviews at a time
const VISIBLE = 2;

export default function ReviewsSection() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(reviews.length / VISIBLE);
  const visible = reviews.slice(page * VISIBLE, page * VISIBLE + VISIBLE);

  return (
    <section className="w-full bg-[#fdfcfb] py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#b8923e]/5 rounded-full -mr-32 -mt-32 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#b8923e]/5 rounded-full -ml-32 -mb-32 blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-[#b8923e] text-[9px] sm:text-[10px] font-medium tracking-[0.4em] sm:tracking-[0.5em] uppercase mb-3 font-montserrat Regular">
            Testimonials
          </p>
          <h2 className="text-[#1a1a1a] text-2xl sm:text-3xl md:text-4xl font-light tracking-tight mb-4 sm:mb-5 font-optima Regular">
            A Reputation Built on Trust
          </h2>
          <div className="w-16 h-[1px] bg-[#b8923e]/40 mx-auto mb-4 sm:mb-5" />
          <p className="text-[#666666] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-inter font-light px-2 sm:px-0">
            Discover why thousands of homeowners and investors across the globe choose Indumaa Evolution for their Dholera journey.
          </p>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10">
          {visible.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl shadow-[0_8px_30px_-15px_rgba(0,0,0,0.06)] p-6 sm:p-8 border border-gray-50 flex flex-col group hover:shadow-[0_15px_40px_-15px_rgba(184,146,62,0.1)] transition-all duration-500"
            >
              <div className="mb-4 sm:mb-5 flex justify-between items-start">
                <div className="p-2 sm:p-2.5 bg-[#b8923e]/5 rounded-lg group-hover:bg-[#b8923e]/10 transition-colors duration-500">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#b8923e]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H12.017V21H14.017ZM5.017 21V13H3.017C2.46472 13 2.017 12.5523 2.017 12V9C2.017 8.44772 2.46472 8 3.017 8H6.017C6.56928 8 7.017 8.44772 7.017 9V15C7.017 15.5523 6.56928 16 6.017 16H3.017C3.017 16.8954 3.91242 18 5.017 18V21H5.017Z" />
                  </svg>
                </div>
                <StarRating />
              </div>
              
              <p className="text-[#5a5a5a] text-sm sm:text-base leading-relaxed italic mb-6 flex-grow font-inter font-light">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4 pt-5 border-t border-gray-100 mt-auto">
                <div className="w-10 h-10 bg-gradient-to-br from-[#b8923e] to-[#d6c89a] rounded-full flex items-center justify-center text-white font-bold text-base font-optima shrink-0">
                  {review.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <h4 className="text-[#1a1a1a] font-bold text-sm font-optima truncate">{review.name}</h4>
                  <p className="text-[#9a8060] text-[9px] sm:text-[10px] uppercase tracking-wider font-medium font-montserrat">Verified Investor</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dot pagination */}
        <div className="flex justify-center items-center gap-3">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`transition-all duration-300 rounded-full ${
                i === page 
                  ? "w-8 h-2 bg-[#b8923e]" 
                  : "w-2 h-2 bg-[#d6c89a] hover:bg-[#b8923e]/50"
              }`}
              aria-label={`Page ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

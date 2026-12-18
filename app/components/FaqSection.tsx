"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Real Estate Developer In Dholera",
    answer:
      "Indumaa Evolution is a leading real estate developer in Dholera Special Investment Region (SIR), offering residential plots, villa plots, and commercial plots. With a focus on transparent transactions and clear legal titles, we help investors and homeowners secure their future in India's most ambitious smart city.",
  },
  {
    question: "Why Choose Indumaa Evolution?",
    answer:
      "Indumaa Evolution stands out for its commitment to quality, transparency, and customer satisfaction. We offer 0% interest payment plans, timely delivery, prime locations within Dholera SIR, luxury furnishing options, and 40+ amenities. Our dedicated team guides you through every step of the investment journey.",
  },
  {
    question: "A Trusted Name in Real Estate",
    answer:
      "With thousands of satisfied investors and homeowners, Indumaa Evolution has built a reputation for trust and reliability. Our projects are backed by clear legal titles, RERA compliance, and government-approved land parcels within the Dholera Special Investment Region.",
  },
  {
    question: "Investment Opportunities in Dholera",
    answer:
      "Dholera SIR offers unparalleled investment opportunities as India's first planned greenfield smart city. With ongoing development till 2040, high job creation, world-class infrastructure, and a dedicated expressway connecting to Ahmedabad, property values are set for significant appreciation.",
  },
  {
    question: "Indumaa Evolution's Impressive Portfolio",
    answer:
      "Our portfolio includes residential plots, villa plots, and commercial plots strategically located near the Dholera SIR boundary. Each project features modern amenities including club house, indoor and outdoor sports facilities, vastu-compliant layouts, and excellent connectivity to major highways, railway stations, and the upcoming international airport.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="w-full bg-white font-sans py-10 sm:py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">

        {/* Title */}
        <h2 className="text-center text-[#b8923e] text-base sm:text-lg font-light tracking-wide mb-8 sm:mb-10 px-2">
          Indumaa Evolution – Real Estate Company in Dholera
        </h2>

        {/* Accordion */}
        <div className="flex flex-col gap-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-sm overflow-hidden"
            >
              {/* Row */}
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-5 py-4 bg-[#f7f7f7] hover:bg-gray-100 transition-colors text-left"
              >
                <span className="text-[#2d2d2d] text-sm font-normal">
                  {faq.question}
                </span>
                {/* Arrow icon — rotates when open */}
                <svg
                  className={`w-4 h-4 text-[#b8923e] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-90" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4-4 4M3 12h18"
                  />
                </svg>
              </button>

              {/* Answer */}
              {openIndex === i && (
                <div className="px-5 py-4 bg-white border-t border-gray-100">
                  <p className="text-[#5a5a5a] text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

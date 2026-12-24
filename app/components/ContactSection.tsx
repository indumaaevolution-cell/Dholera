"use client";

import { useState } from "react";
import Image from "next/image";

const budgets = [
  "Under ₹20 Lakhs",
  "₹20–50 Lakhs",
  "₹50 Lakhs–1 Cr",
  "₹1 Cr–2 Cr",
  "Above ₹2 Cr",
];

const unitTypes = ["Residential Plot", "Commercial Plot", "Villa Plot", "Industrial Plot"];

const timelines = [
  "Immediately",
  "Within 3 Months",
  "Within 6 Months",
  "Within 1 Year",
  "Just Exploring",
];

export default function ContactSection() {
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    budget: "",
    unitType: "",
    timeline: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Our property expert will contact you shortly.");
  };

  return (
    <section className="w-full relative font-sans min-h-[600px] md:min-h-[520px] flex items-stretch">
      {/* Background city image */}
      <div className="absolute inset-0">
        <Image
          src="/hero-dubai-final.png"
          alt="City skyline"
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
        {/* Dark overlay on left side */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
      </div>

      {/* Content row */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-10">

        {/* Left text */}
        <div className="flex-1 max-w-xs text-center md:text-left">
          <h2 className="text-white text-2xl sm:text-3xl font-light tracking-[0.12em] uppercase mb-3 sm:mb-4">
            Let&apos;s Connect
          </h2>
          <div className="w-12 h-px bg-white/60 mb-4 sm:mb-5 mx-auto md:mx-0" />
          <p className="text-white/80 text-sm leading-relaxed">
            Share your details, and one of our property experts will be in touch shortly.
          </p>
        </div>

        {/* Right form card */}
        <div className="w-full max-w-[480px] md:w-[480px] bg-white/95 backdrop-blur-sm shadow-2xl p-5 sm:p-7 flex flex-col gap-3">

          {/* Row 1: First + Last name */}
          <div className="grid grid-cols-2 gap-3">
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="First Name*"
              className="border border-gray-200 px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#b8923e] transition-colors"
            />
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Last Name*"
              className="border border-gray-200 px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#b8923e] transition-colors"
            />
          </div>

          {/* Phone with country code */}
          <div className="flex border border-gray-200 focus-within:border-[#b8923e] transition-colors">
            <div className="flex items-center gap-1.5 px-3 border-r border-gray-200 bg-gray-50 flex-shrink-0">
              {/* India flag emoji + code */}
              <span className="text-base">🇮🇳</span>
              <span className="text-sm text-gray-600 font-medium">+91</span>
              <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number*"
              className="flex-1 px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none bg-transparent"
            />
          </div>

          {/* Email */}
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email*"
            type="email"
            className="border border-gray-200 px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#b8923e] transition-colors"
          />

          {/* Budget */}
          <select
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className="border border-gray-200 px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-[#b8923e] transition-colors bg-white appearance-none"
          >
            <option value="" disabled>Select a Budget*</option>
            {budgets.map((b) => (
              <option key={b} value={b} className="text-gray-700">{b}</option>
            ))}
          </select>

          {/* Unit Type */}
          <select
            name="unitType"
            value={form.unitType}
            onChange={handleChange}
            className="border border-gray-200 px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-[#b8923e] transition-colors bg-white appearance-none"
          >
            <option value="" disabled>Select Unit Type*</option>
            {unitTypes.map((u) => (
              <option key={u} value={u} className="text-gray-700">{u}</option>
            ))}
          </select>

          {/* Purchase Timeline */}
          <select
            name="timeline"
            value={form.timeline}
            onChange={handleChange}
            className="border border-gray-200 px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-[#b8923e] transition-colors bg-white appearance-none"
          >
            <option value="" disabled>Purchase Timeline*</option>
            {timelines.map((t) => (
              <option key={t} value={t} className="text-gray-700">{t}</option>
            ))}
          </select>

          {/* Checkbox */}
          <label className="flex items-start gap-2 cursor-pointer mt-1">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 accent-[#b8923e] w-4 h-4 flex-shrink-0"
            />
            <span className="text-[11px] text-gray-500 leading-relaxed">
              I agree to be contacted by Indumaa Evolution and accept the{" "}
              <a href="#" className="underline hover:text-[#b8923e]">Terms &amp; Conditions</a>.
            </span>
          </label>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!agreed}
            className="mt-1 w-full bg-[#b8923e] text-white text-xs font-semibold tracking-[0.25em] uppercase py-4 hover:bg-[#a07d35] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit
          </button>
        </div>
      </div>
    </section>
  );
}

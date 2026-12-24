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

export default function ContactSection({ showBanner = false }: { showBanner?: boolean }) {
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    budget: "",
    unitType: "",
    timeline: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Our property expert will contact you shortly.");
  };

  return (
    <section id="contact" className={`w-full bg-[#f8fafc] py-10 sm:py-16 px-4 sm:px-6 relative ${showBanner ? "pt-20 sm:pt-28" : ""}`}>
      {/* Top Accent Bar */}
      {showBanner && <div className="absolute top-0 left-0 w-full h-2 bg-[#fef6e7]" />}

      <div className="max-w-7xl mx-auto">
        {/* Top Image Banner (One above GET IN TOUCH) */}
        {showBanner && (
          <div className="w-full aspect-[21/9] sm:aspect-[3/1] relative rounded-3xl overflow-hidden mb-8 shadow-md border border-gray-100">
            <Image
              src="/smart-city.png"
              alt="Dholera Smart City Banner"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-[#2563eb] text-[10px] font-bold tracking-widest uppercase mb-2">GET IN TOUCH</p>
          <h2 className="text-[#0f172a] text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4">
            Contact Us for <span className="text-[#2563eb]">Dholera Investment</span>
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Get expert guidance on plots in Dholera Smart City. Our team is here to help you 24/7.
          </p>
        </div>

        {/* Bottom Image Section (Niche image add karo) */}
        {showBanner && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-md group">
                <Image src="/airport.png" alt="Airport" fill className="object-cover transition-transform group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-black/40 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-widest text-center">International Airport</div>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-md group">
                <Image src="/metro.jpg" alt="Metro" fill className="object-cover transition-transform group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-black/40 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-widest text-center">Metro Corridor</div>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-md group">
                <Image src="/villas.png" alt="Villas" fill className="object-cover transition-transform group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-black/40 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-widest text-center">Smart Living</div>
            </div>
            {/* Additional Row */}
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-md group">
                <Image src="/tata-gate.png" alt="Industrial Hub" fill className="object-cover transition-transform group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-black/40 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-widest text-center">Industrial Hub</div>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-md group">
                <Image src="/modi-tata.png" alt="Government Vision" fill className="object-cover transition-transform group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-black/40 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-widest text-center">Government Vision</div>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-md group">
                <Image src="/micro1.jpg" alt="Infrastructure" fill className="object-cover transition-transform group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-black/40 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-widest text-center">Infrastructure</div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          
          {/* Left Column: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#f1f5f9] rounded-3xl p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 bg-[#2563eb] text-white text-[9px] font-bold px-3 py-1 rounded-full mb-4">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                24/7 Support
              </div>
              <h3 className="text-[#0f172a] text-xl sm:text-2xl font-bold mb-4">Let&apos;s Talk About Your Dream Plot</h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6">
                Whether you&apos;re looking for a residential plot, commercial space, or investment opportunity in Dholera Smart City, we&apos;re here to guide you.
              </p>

              <div className="space-y-3">
                {/* Phone Card */}
                <div className="bg-white rounded-xl p-3 flex items-center gap-4 shadow-sm border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-[#2563eb] flex items-center justify-center text-white shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-400 text-[9px] font-bold uppercase tracking-wider">Phone Number</p>
                    <p className="text-[#0f172a] text-sm font-bold">+91 9990347428</p>
                  </div>
                </div>

                {/* Email Card */}
                <div className="bg-white rounded-xl p-3 flex items-center gap-4 shadow-sm border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-[#2563eb] flex items-center justify-center text-white shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-400 text-[9px] font-bold uppercase tracking-wider">Email Address</p>
                    <p className="text-[#0f172a] text-sm font-bold">info@indumaaevolution.com</p>
                  </div>
                </div>

                {/* Address Card */}
                <div className="bg-white rounded-xl p-3 flex items-center gap-4 shadow-sm border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-[#2563eb] flex items-center justify-center text-white shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-400 text-[9px] font-bold uppercase tracking-wider">Office Address</p>
                    <p className="text-[#0f172a] text-sm font-bold leading-snug">Office A-252, Grandthum, Techzone IV Greater Noida West, Uttar Pradesh 201306</p>
                  </div>
                </div>

                {/* Working Hours Card */}
                <div className="bg-white rounded-xl p-3 flex items-center gap-4 shadow-sm border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-[#2563eb] flex items-center justify-center text-white shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-400 text-[9px] font-bold uppercase tracking-wider">Working Hours</p>
                    <p className="text-[#0f172a] text-sm font-bold">Wed - Mon: 10:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-100 h-full">
              <h3 className="text-[#0f172a] text-xl font-bold mb-2">Send Us a Message</h3>
              <p className="text-gray-500 text-xs mb-8">Fill in the details below and our team will get back to you within 24 hours.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Your Name</label>
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full bg-[#f8fafc] border border-gray-100 rounded-2xl px-5 py-4 text-xs font-semibold focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all duration-300"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full bg-[#f8fafc] border border-gray-100 rounded-2xl px-5 py-4 text-xs font-semibold focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Phone Number (10 digits)</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone"
                      className="w-full bg-[#f8fafc] border border-gray-100 rounded-2xl px-5 py-4 text-xs font-semibold focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all duration-300"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Choose Services</label>
                    <div className="relative">
                      <select
                        name="unitType"
                        value={form.unitType}
                        onChange={handleChange}
                        className="w-full bg-[#f8fafc] border border-gray-100 rounded-2xl px-5 py-4 text-xs font-semibold focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all duration-300 appearance-none pointer-events-auto cursor-pointer"
                      >
                        <option value="">Select Service</option>
                        {unitTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Your Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your requirement..."
                    rows={4}
                    className="w-full bg-[#f8fafc] border border-gray-100 rounded-2xl px-5 py-4 text-xs font-semibold focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-xs tracking-[0.2em] uppercase hover:bg-blue-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-blue-100 flex items-center justify-center gap-3 mt-4 group"
                >
                  <span className="group-hover:scale-110 transition-transform">🚀</span> Submit Request Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

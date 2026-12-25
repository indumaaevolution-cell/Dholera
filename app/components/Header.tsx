"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  {
    label: "PROJECTS",
    children: [
      { name: "GREENZ – Dholera", slug: "greenz-dholera", type: "project" },
      { name: "EARTH-2 Dholera", slug: "earth-2-dholera", type: "project" },
      { name: "EARTH-4 Dholera", slug: "earth-4-dholera", type: "project" },
      { name: "Samridhhi Dholera", slug: "samridhhi-dholera", type: "project" }
    ],
  },
  {
    label: "DHOLERA ASSIST",
    children: [
      { name: "Investment Guide", slug: "assist", type: "anchor" },
      { name: "Site Visit", slug: "assist", type: "anchor" },
      { name: "Legal Support", slug: "assist", type: "anchor" },
      { name: "NRI Services", slug: "assist", type: "anchor" }
    ],
  },
  {
    label: "ABOUT US",
    children: [
      { name: "Our Story", slug: "about", type: "anchor" },
      { name: "Leadership Team", slug: "about", type: "anchor" },
      { name: "Awards & Recognition", slug: "about", type: "anchor" },
      { name: "CSR", slug: "about", type: "anchor" }
    ],
  },
  {
    label: "MEDIA",
    children: [
      { name: "News", slug: "news", type: "anchor" },
      { name: "Gallery", slug: "gallery", type: "anchor" },
      { name: "Videos", slug: "gallery", type: "anchor" }
    ],
  },
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full font-sans z-[100] m-0 p-0">
      {/* ── Navbar ── */}
      <nav className="bg-[#f6f3ea] px-6 md:px-36 h-16 sm:h-20 flex items-center justify-between relative">

        {/* Logo */}
        <div className="flex items-center gap-1 flex-shrink-0 relative z-[110]">
          <Image
            src="/logo1.png"
            alt="Indumaa Evolution"
            width={120}
            height={30}
            className="object-contain w-[100px] h-[25px] sm:w-[140px] sm:h-[35px] md:w-[160px] md:h-[40px]"
            priority
          />
        </div>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => setOpenMenu(link.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="flex items-center gap-1 text-[#0d1b2e] text-xs font-bold tracking-widest hover:text-[#b8923e] transition-colors whitespace-nowrap uppercase px-3 py-1.5 rounded hover:bg-[#b8923e]/10 border border-transparent hover:border-[#b8923e]/30">
                {link.label}
                <svg className="w-3 h-3 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown */}
              {openMenu === link.label && (
                <div className="absolute top-full left-0 mt-1 bg-white rounded-md shadow-lg py-1 min-w-[180px]">
                  {link.children.map((child: any) => (
                    <Link
                      key={typeof child === 'string' ? child : child.name}
                      href={
                        typeof child === 'string' 
                          ? "#" 
                          : child.type === "anchor"
                            ? `/#${child.slug}`
                             : child.type === "project"
                               ? `/projects/${child.slug}`
                               : "#"
                       }
                      className="block px-4 py-2.5 text-xs text-[#1a1a1a] hover:bg-[#b8923e]/10 hover:text-[#b8923e] hover:pl-5 transition-all duration-200 font-bold tracking-wide border-l-2 border-transparent hover:border-[#b8923e]"
                    >
                      {typeof child === 'string' ? child : child.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop CTA buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="flex items-center gap-1.5 border border-[#0d1b2e]/40 text-[#0d1b2e] text-[10px] font-bold tracking-widest px-4 py-2 rounded hover:border-[#0d1b2e] transition-colors whitespace-nowrap uppercase"
          >
            CONTACT US
          </Link>
          <a
            href="https://wa.me/919990347428"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25d366] text-white text-[10px] font-semibold px-4 py-2 rounded hover:bg-[#1ebe5d] transition-colors whitespace-nowrap font-montserrat"
          >
            WHATSAPP
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden relative z-[110] p-2 text-[#0d1b2e]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        {/* Mobile menu overlay */}
        <div
          className={`lg:hidden fixed inset-0 bg-[#f8f5ed] z-[105] transition-transform duration-300 ease-in-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full pt-24 px-8 pb-10 overflow-y-auto">
            <div className="space-y-8">
              {navLinks.map((link) => (
                <div key={link.label} className="border-b border-black/5 pb-6">
                  <h3 className="text-[#0d1b2e] text-sm font-bold tracking-[0.2em] uppercase mb-4 font-montserrat">
                    {link.label}
                  </h3>
                  <div className="flex flex-col gap-3 pl-2">
                    {link.children.map((child: any) => (
                      <Link
                        key={typeof child === 'string' ? child : child.name}
                        href={
                          typeof child === 'string' 
                            ? "#" 
                            : child.type === "anchor"
                              ? `/#${child.slug}`
                                : child.type === "project"
                                  ? `/projects/${child.slug}`
                                  : "#"
                          }
                        onClick={() => setMobileOpen(false)}
                        className="text-[#666666] text-sm font-inter hover:text-[#b8923e]"
                      >
                        {typeof child === 'string' ? child : child.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-10 flex flex-col gap-4">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 border border-[#0d1b2e] text-[#0d1b2e] py-4 rounded-xl font-bold text-xs tracking-widest uppercase font-montserrat"
              >
                Contact Us
              </Link>
              <a
                href="https://wa.me/919990347428"
                className="flex items-center justify-center gap-2 bg-[#25d366] text-white py-4 rounded-xl font-bold text-xs tracking-widest uppercase font-montserrat shadow-lg shadow-green-200"
              >
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const aboutLinks = [
  "Company Profile",
  "Founders Message",
  "Leadership Team",
  "Management Team",
  "Our Journey",
  "Careers",
  "Sitemap",
  "Contact",
];

const projectLinks = [
  { name: "GREENZ – Dholera", href: "/projects/greenz-dholera" },
  { name: "EARTH-2 Dholera", href: "/projects/earth-2-dholera" },
  { name: "EARTH-4 Dholera", href: "/projects/earth-4-dholera" },
  { name: "Samridhhi Dholera", href: "/projects/samridhhi-dholera" },
];

const assistLinks = ["1% Payment Plan", "Broker Portal"];

const mediaLinks = ["News", "Video", "Blog", "Investment", "FAQs"];

const mediaHrefs: Record<string, string> = {
  "News": "/#news",
  "Video": "/#gallery",
  "Blog": "/#news",
  "Investment": "/#assist",
  "FAQs": "/#faqs",
};

function FooterCol({ title, links, hrefs }: { title: string; links: string[]; hrefs?: Record<string, string> }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="text-[#b03570] text-[11px] font-bold tracking-[0.2em] uppercase mb-1 font-montserrat border-b border-[#b03570]/20 pb-2">
        {title}
      </h4>
      <div className="flex flex-col gap-2">
        {links.map((link) => (
          <a
            key={link}
            href={hrefs?.[link] ?? "#"}
            className="text-[#444] text-[11px] font-semibold tracking-[0.05em] uppercase hover:text-[#b03570] hover:translate-x-1 transition-all duration-300 leading-tight font-inter"
          >
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Footer() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <footer className="w-full bg-[#f8f5ed] font-sans border-t border-[#0d1b2e]/5">

      {/* ── Top section ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-10 pt-5 sm:pt-8 pb-4 sm:pb-6 flex flex-col lg:flex-row items-center lg:items-start justify-between gap-4 sm:gap-6 border-b border-[#0d1b2e]/10">
        
        <div className="flex flex-col items-center lg:items-start gap-6 max-w-md">
          {/* Logo */}
          <div className="bg-white rounded-xl px-4 py-3 shadow-sm border border-[#0d1b2e]/5">
            <Image
              src="/logo1.png"
              alt="Indumaa Evolution"
              width={180}
              height={45}
              className="object-contain"
            />
          </div>
          {/* <p className="text-[#666666] text-sm leading-relaxed text-center lg:text-left font-inter">
            Building the future of Dholera SIR with innovation, integrity, and the revolutionary 1% payment ecosystem. Secure your future with Indumaa Evolution.
          </p> */}
        </div>

        {/* Social icons */}
        <div className="flex flex-col items-center lg:items-end gap-4">
          <span className="text-[#0d1b2e] text-xs font-bold tracking-[0.2em] uppercase font-montserrat">
            Follow Our Journey
          </span>
          <div className="flex items-center gap-3">
            {[
              { 
                id: "fb", 
                icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3l-.5 3H13v6.8c4.56-.93 8-4.96 8-9.8z"/>
                  </svg>
                )
              },
              { 
                id: "tw", 
                icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                )
              },
              { 
                id: "ig", 
                icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.981 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                )
              },
              { 
                id: "li", 
                icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                )
              },
              { 
                id: "yt", 
                icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                )
              }
            ].map((social) => (
              <a 
                key={social.id} 
                href="#" 
                className="w-10 h-10 border border-[#0d1b2e]/20 flex items-center justify-center text-[#0d1b2e] hover:bg-[#0d1b2e] hover:text-white transition-all duration-300 shadow-sm"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main link grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-10 py-10 sm:py-16 grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 border-b border-[#0d1b2e]/10">
        <FooterCol title="About Us" links={aboutLinks} />
        <FooterCol title="Projects" links={projectLinks.map(p => p.name)} hrefs={Object.fromEntries(projectLinks.map(p => [p.name, p.href]))} />
        <FooterCol title="Dholera Assist" links={assistLinks} />
        <FooterCol title="Media" links={mediaLinks} hrefs={mediaHrefs} />
      </div>

      {/* ── Bottom bar ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-[#999999] text-[10px] sm:text-[11px] tracking-widest font-montserrat text-center sm:text-left">
          © {isClient ? new Date().getFullYear() : "2026"} INDUMAA EVOLUTION. ALL RIGHTS RESERVED.
        </p>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
          {["Privacy Policy", "Terms & Conditions", "Cookie Policy"].map((item) => (
            <a key={item} href="#" className="text-[#999999] text-[10px] sm:text-[11px] hover:text-[#b8923e] transition-colors font-montserrat font-medium uppercase">
              {item}
            </a>
          ))}
        </div>
      </div>

    </footer>
  );
}

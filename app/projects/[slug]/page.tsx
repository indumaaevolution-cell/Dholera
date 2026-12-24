import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/app/data/projects";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <main className="min-h-screen bg-white font-sans">

      {/* Back button */}
      <div className="pt-24 pb-4 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#b03570] text-xs font-bold tracking-widest uppercase hover:underline"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Back to Home
        </Link>
      </div>

      {/* ── Hero: image + description ── */}
      <div className="px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto pb-12">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">

          {/* Left — image panel */}
          <div className="w-full md:w-[52%] flex-shrink-0">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl aspect-[4/3] sm:aspect-video md:aspect-auto md:h-[520px] min-h-[300px] md:min-h-[480px]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 46vw"
                priority
              />
              {/* no overlays */}
            </div>
          </div>

          {/* Right — content */}
          <div className="flex-1 flex flex-col justify-center pt-4 md:pt-8">
            <h1 className="text-[#0d1b2e] text-3xl sm:text-4xl font-extrabold mb-6 leading-tight">
              {project.title}
            </h1>
            <div className="space-y-4 mb-8">
              {project.description.map((para, i) => (
                <p key={i} className="text-[#444] text-sm sm:text-base leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#b03570] text-white text-xs font-bold tracking-widest uppercase px-8 py-4 w-fit hover:bg-[#92295d] transition-colors"
              >
                {project.ctaLabel}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 12h14" />
                </svg>
              </Link>
              <a
                href="/Indumaa_Evolution_Brochure_4K.pdf"
                download="Indumaa_Evolution_Brochure_4K.pdf"
                className="inline-flex items-center gap-2 bg-[#b03570] text-white text-xs font-bold tracking-widest uppercase px-8 py-4 w-fit hover:bg-[#92295d] transition-colors"
              >
                DOWNLOAD BROCHURE
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ── Detail Sections ── */}
      {project.detailSections && project.detailSections.length > 0 && (
        <div className="border-t border-gray-100 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto py-12 space-y-12">
          {project.detailSections.map((section, si) => (
            <div key={si}>

              {/* Section heading */}
              <h2 className="text-[#0d1b2e] text-xl sm:text-2xl font-extrabold mb-3">
                {section.heading}
              </h2>

              {/* Intro paragraph */}
              {section.intro && (
                <div className="text-[#444] text-sm leading-relaxed mb-4 space-y-1">
                  {section.intro.split('\n').map((line, li) => (
                    <p key={li}>{line}</p>
                  ))}
                </div>
              )}

              {/* Top-level bullets */}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 mb-5">
                  {section.bullets.map((b, bi) => (
                    <li key={bi} className="flex items-start gap-2 text-sm text-[#333]">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#333] flex-shrink-0" />
                      <span>
                        <strong>{b.bold}</strong>
                        {b.rest}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Highlight box */}
              {section.highlight && !section.subsections && (
                <div className="border-l-4 border-[#b03570]/40 bg-[#fdf4f8] px-5 py-4 rounded-r-lg mb-5">
                  <p className="text-sm text-[#333] leading-relaxed">
                    {section.highlight}
                  </p>
                </div>
              )}

              {/* Subsections */}
              {section.subsections && section.subsections.map((sub, ssi) => (
                <div key={ssi} className="mt-4">
                  {sub.subheading && (
                    <p className="text-sm font-bold text-[#0d1b2e] mb-2">{sub.subheading}</p>
                  )}
                  {sub.text && (
                    <p className="text-sm text-[#444] leading-relaxed mb-3">{sub.text}</p>
                  )}
                  {sub.bullets && sub.bullets.length > 0 && (
                    <ul className="space-y-2 mb-4">
                      {sub.bullets.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-2 text-sm text-[#333]">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#333] flex-shrink-0" />
                          <span>
                            <strong>{b.bold}</strong>
                            {b.rest}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* Highlight box after subsections */}
              {section.highlight && section.subsections && (
                <div className="border-l-4 border-[#b03570]/40 bg-[#fdf4f8] px-5 py-4 rounded-r-lg mt-4">
                  <p className="text-sm text-[#333] leading-relaxed">
                    {section.highlight}
                  </p>
                </div>
              )}

              {/* Highlight at section bottom (if subsections exist) */}
              {section.subsections && section.highlight && null /* already rendered above */}

            </div>
          ))}
        </div>
      )}

    </main>
  );
}

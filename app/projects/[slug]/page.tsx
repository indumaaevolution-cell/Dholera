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
      <div className="px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto pb-8 sm:pb-12">
        <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">

          {/* Image panel */}
          <div className="w-full md:w-[52%] flex-shrink-0">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl"
              style={{ height: 'min(60vw, 520px)', minHeight: '240px' }}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 52vw"
                priority
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col justify-center pt-2 md:pt-8">
            <h1 className="text-[#0d1b2e] text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
              {project.title}
            </h1>
            <div className="space-y-3 mb-6">
              {project.description.map((para, i) => (
                <p key={i} className="text-[#444] text-sm sm:text-base leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#b03570] text-white text-xs font-bold tracking-widest uppercase px-6 py-3.5 hover:bg-[#92295d] transition-colors"
              >
                {project.ctaLabel}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 12h14" />
                </svg>
              </Link>
              <a
                href={project.brochurePdf ?? "/Indumaa_Evolution_Brochure_4K.pdf"}
                download
                className="inline-flex items-center justify-center gap-2 bg-[#b03570] text-white text-xs font-bold tracking-widest uppercase px-6 py-3.5 hover:bg-[#92295d] transition-colors"
              >
                DOWNLOAD BROCHURE
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ── Detail Sections ── */}
      {project.detailSections && project.detailSections.length > 0 && (
        <div className="border-t border-gray-100 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto py-8 sm:py-12 space-y-10 sm:space-y-12">
          {project.detailSections.map((section, si) => (
            <div key={si}>
              <h2 className="text-[#0d1b2e] text-lg sm:text-xl md:text-2xl font-extrabold mb-3">
                {section.heading}
              </h2>
              {section.intro && (
                <div className="text-[#444] text-sm leading-relaxed mb-4 space-y-1">
                  {section.intro.split('\n').map((line, li) => (
                    <p key={li}>{line}</p>
                  ))}
                </div>
              )}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 mb-5">
                  {section.bullets.map((b, bi) => (
                    <li key={bi} className="flex items-start gap-2 text-sm text-[#333]">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#333] flex-shrink-0" />
                      <span><strong>{b.bold}</strong>{b.rest}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.highlight && !section.subsections && (
                <div className="border-l-4 border-[#b03570]/40 bg-[#fdf4f8] px-4 py-3 sm:px-5 sm:py-4 rounded-r-lg mb-5">
                  <p className="text-xs sm:text-sm text-[#333] leading-relaxed">{section.highlight}</p>
                </div>
              )}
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
                          <span><strong>{b.bold}</strong>{b.rest}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              {section.highlight && section.subsections && (
                <div className="border-l-4 border-[#b03570]/40 bg-[#fdf4f8] px-4 py-3 sm:px-5 sm:py-4 rounded-r-lg mt-4">
                  <p className="text-xs sm:text-sm text-[#333] leading-relaxed">{section.highlight}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── Explore Plots in Dholera ── */}
      {project.exploreImages && project.exploreImages.length > 0 && (
        <div className="bg-[#f8f5ed] px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto py-10 sm:py-14">
          <div className="mb-8 sm:mb-10">
            <p className="text-[#b03570] text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase mb-2">
              GALLERY
            </p>
            <h2 className="text-[#0d1b2e] text-xl sm:text-2xl md:text-3xl font-extrabold">
              Explore Plots in Dholera
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {project.exploreImages.map((img, idx) => (
              <div
                key={idx}
                className="relative rounded-xl overflow-hidden shadow-md group"
                style={{ aspectRatio: '4/3' }}
              >
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-white text-xs font-semibold">{img.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </main>
  );
}

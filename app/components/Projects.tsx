'use client';

export default function Projects() {
  return (
    <div
      className="w-full flex flex-col items-center justify-center text-center px-6 py-24 sm:py-40"
      style={{ backgroundColor: '#f6f3ea' }}
    >
      <p
        className="text-[#9a9a9a] text-[10px] tracking-[0.5em] uppercase font-semibold mb-4"
      >
        FEATURED
      </p>
      <h2
        className="text-[#b8923e] text-4xl sm:text-5xl md:text-6xl font-light tracking-[0.2em] sm:tracking-[0.3em] uppercase"
        style={{ fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif' }}
      >
        PROJECTS
      </h2>
    </div>
  );
}

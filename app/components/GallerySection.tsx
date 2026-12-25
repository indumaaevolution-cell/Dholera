import Image from "next/image";

const galleryItems = [
  {
    title: "International Airport",
    category: "Infrastructure",
    image: "/airport.png",
  },
  {
    title: "Smart Living Villas",
    category: "Residential",
    image: "/villas.png",
  },
  {
    title: "Metro Connectivity",
    category: "Transport",
    image: "/metro.jpg",
  },
  {
    title: "Industrial Hub",
    category: "Business",
    image: "/tata-gate.png",
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="w-full bg-[#f7f1e4] font-sans py-6 sm:py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-block px-4 py-1 bg-blue-50 rounded-full mb-3">
            <p className="text-blue-600 text-[10px] sm:text-xs font-bold tracking-widest uppercase">
              Our Vision
            </p>
          </div>
          <h2 className="text-[#0f172a] text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Project <span className="text-blue-600">Gallery</span>
          </h2>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative w-full h-64 sm:h-72 flex-shrink-0 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                   <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-sm">
                      <span className="text-[#0f172a] text-[10px] font-bold tracking-wide uppercase">{item.category}</span>
                   </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-2">
                <h3 className="text-[#0f172a] text-lg font-bold group-hover:text-blue-600 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs font-medium uppercase tracking-widest">
                  Dholera Smart City
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All button */} 
        <div className="flex justify-center">
          <a
            href="#"
            className="group relative inline-flex items-center gap-4 bg-[#0f172a] text-white text-xs font-bold tracking-[0.2em] uppercase px-10 py-5 rounded-2xl hover:bg-blue-600 transition-all duration-300 shadow-xl overflow-hidden"
          >
            <span className="relative z-10">View Full Gallery</span>
            <svg className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}

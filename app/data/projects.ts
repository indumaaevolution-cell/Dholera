export interface ProjectStat {
  icon: string;
  value: string;
  label: string;
}

export interface DetailBullet {
  bold: string;
  rest: string;
}

export interface DetailSection {
  heading: string;
  intro?: string;
  bullets?: DetailBullet[];
  highlight?: string;
  subsections?: {
    subheading?: string;
    text?: string;
    bullets?: DetailBullet[];
  }[];
}

export interface Project {
  slug: string;
  num: string;
  title: string;
  desc: string;
  image: string;
  flip: boolean;
  subtitle: string;
  description: string[];
  stats: ProjectStat[];
  bottomBadge: string;
  bottomCta: string;
  ctaLabel: string;
  brochurePdf?: string;
  exploreImages?: { src: string; label: string }[];
  detailSections?: DetailSection[];
}

export const projects: Project[] = [
  {
    slug: "greenz-dholera",
    num: "01",
    title: "GREENZ – Dholera",
    desc: " Premium Plots for Sale in Dholera, Gujarat GREENZ – Dholera offers an excellent opportunity to own land in one of India's emerging smart city regions. With developing infrastructure, expressway connectivity, upcoming airport facilities and growing industrial development, the region holds significant potential for long-term investment.Whether you are planning to build your dream home or invest in land for the future, GREENZ – Dholera is an opportunity to be part of Gujarat's evolving urban landscape. ",
    image: "/image copy 5.png",
    flip: false,
    subtitle: "Gujarat's Largest Aviation Project",
    description: [
      "Your Land. Your Investment. Your Future.GREENZ – Dholera by Indumaa Evolution presents an exciting opportunity to own land in one of Gujarat's emerging smart city regions. Designed for forward-thinking investors and aspiring landowners, GREENZ offers an opportunity to create a valuable real estate asset in a developing destination.Dholera's transformation through international airport development, Ahmedabad–Dholera Expressway connectivity, semiconductor projects and modern urban infrastructure is creating new possibilities for economic and residential growth.",
      " Whether you are looking for a long-term investment or planning to build your dream home in the future, GREENZ – Dholera offers an opportunity to become part of this evolving development landscape.Discover your ideal plot with Indumaa Evolution and take the first step towards building a prosperous future.",
    ],
    stats: [
      { icon: "✈️", value: "3,200 MTR", label: "Runway Code 4E" },
      { icon: "🏛️", value: "INTL STD", label: "Passenger Terminal" },
      { icon: "📦", value: "CARGO", label: "Dedicated Facility" },
      { icon: "📍", value: "STRATEGIC", label: "Within Dholera SIR" },
    ],
    bottomBadge: "Dholera Special Investment Region (DSIR)",
    bottomCta: "Invest Today in Residential & Commercial Plots near Dholera Airport",
    ctaLabel: "EXPLORE PLOTS IN DHOLERA",
    exploreImages: [
      { src: "/Greenz_16-9_4K.png",        label: "Greenz Master Plan" },
      { src: "/image copy 5.png",           label: "Greenz Entrance" },
      { src: "/micro1.jpg",                 label: "Site View" },
      { src: "/way1.jpg",                   label: "Road Connectivity" },
      { src: "/airport_page-0001.jpg",      label: "Airport Proximity" },
      { src: "/page-1.jpg",                 label: "Development Zone" },
    ],
    detailSections: [
      {
        heading: "GREENZ – Dholera | Location & Development Highlights",
        intro: "GREENZ – Dholera offers an opportunity to invest in land within Gujarat's emerging smart city region. The ongoing infrastructure and industrial developments across Dholera are creating new opportunities for landowners and investors.",
        bullets: [
          { bold: "International Airport", rest: "—  Supporting future domestic and international connectivity." },
          { bold: "Ahmedabad–Dholera Expressway", rest: "— Enhancing regional accessibility and transportation." },
          { bold: "Semiconductor Industry", rest: "— Creating opportunities for employment and economic development." },
          { bold: "Smart City Infrastructure", rest: "— Planned urban development with modern infrastructure and essential services." },
          { bold: "Commercial Development", rest: "— Emerging opportunities in business, retail and industrial sectors" },
        ],
        highlight: "GREENZ – Dholera is more than a land investment. It is an opportunity to become part of Gujarat's evolving smart city landscape and build a foundation for your future.",
      },
      {
        heading: "GREENZ Dholera",
        intro: "Dholera International Airport is located near Navagam village, Dholera Taluka, Ahmedabad district — within the Dholera SIR. It is approximately 20-25 km from the Dholera Activation Area and roughly 100 km from Ahmedabad.",
        subsections: [
          {
            subheading: "How will connectivity work:",
            bullets: [
              { bold: "Ahmedabad–Dholera Expressway.", rest: "Opened to traffic in March 2026, cutting travel time from Ahmedabad to roughly 40–45 minutes. " },
              { bold: "Activation Area Utilities", rest: "— direct road connection" },
              { bold: "Tata Semiconductor", rest: "Structural and cleanroom construction is actively underway in the notified SEZ.  " },
              { bold: "Dholera International Airport", rest: "Construction reached roughly 80% completion in mid-to-late 2026, with runway paving finished and calibration/cargo readiness advancing." },
            ],
          },
        ],
        highlight: "This is why Indumaa Evolution focuses on residential and commercial plots near the expressway and airport corridor — because where connectivity is best, appreciation is fastest.",
      },
      // {
      //   heading: "World-Class Infrastructure At GREENZ Dholera",
      //   bullets: [
      //     { bold: "", rest: "Two parallel runways (Phase 1: 3,200 m, expandable to 4,000 m class in the future)" },
      //     { bold: "", rest: "Modern passenger terminal with international standards" },
      //     { bold: "", rest: "Dedicated cargo apron and cargo-handling facility" },
      //     { bold: "", rest: "State-of-the-art Air Traffic Control (ATC) tower" },
      //     { bold: "", rest: "Commercial zone and Aerocity precinct" },
      //     { bold: "", rest: "Land parcels for hotels and convention centers" },
      //     { bold: "", rest: "Eco-friendly, sustainable terminal design with green building features" },
      //     { bold: "", rest: "Direct expressway and rail connectivity planned" },
      //   ],
      // },
      {
        heading: "What Makes GREENZ – Dholera a Smart Investment?",
        bullets: [
          { bold: "Strategic Location", rest: "—Invest in Gujarat's emerging smart city region." },
          { bold: "Future Home Planning", rest: "—Own land for your future residential plans, subject to applicable approvals." },
          { bold: "Future Growth Potential ", rest: "— Opportunities supported by ongoing regional infrastructure development." },
          { bold: "Enhanced Connectivity", rest: "- Improved accessibility through major transportation projects." },
          { bold: "Economic Development", rest: "Growing industrial and business opportunities." },
          { bold: "Long-Term Asset Creation", rest: "Build a valuable real estate asset for future generations." },
          { bold: "Investment Diversification", rest: "— Strengthen your investment portfolio through land ownership." },
        ],
      },
      {
        heading: "Why Invest in Plots at GREENZ – Dholera?",
        intro: "Premium Plots for Sale in Dholera, GujaratDiscover your ideal plot at GREENZ – Dholera with Indumaa Evolution. Whether you are looking to build your dream home or make a long-term land investment, GREENZ offers an exciting opportunity to own land in Gujarat's emerging smart city region. Invest today and build a foundation for your future.",
        subsections: [
          {
            subheading: "Key Benefits of Investing in GREENZ – Dholera:",
            bullets: [
              { bold: "Strategic Location", rest: "— Invest in one of India's emerging smart city regions." },
              { bold: "Excellent Connectivity Potential", rest: "—  Benefit from regional expressway and international airport development." },
              { bold: "Long-Term Investment Potential", rest: "— Explore opportunities for land value appreciation as the region develops." },
              { bold: "Industrial growth", rest: "— semiconductor, electronics, pharma, and agritech units benefit directly from faster cargo movement" },
              { bold: "Future Development Opportunities", rest: "—  Secure land for your future plans, subject to applicable land-use approvals." },
            ],
          },
        ],
      },
      {
        heading: "GREENZ – A Gateway to Dholera's Future Development",
        intro: "GREENZ – Dholera offers an opportunity to invest in land within a rapidly evolving development region. With planned infrastructure, improved connectivity and emerging commercial and industrial hubs, Dholera presents promising opportunities for future growth.",
        bullets: [
          { bold: "", rest: "Dholera International Airport Development" },
          { bold: "", rest: "Ahmedabad–Dholera Expressway Connectivity" },
          { bold: "", rest: "Semiconductor and Industrial Development" },
          { bold: "", rest: "Planned Commercial and Business Hubs" },
          { bold: "", rest: "Long-Term Land Investment Potential" },
          { bold: "", rest: "Logistics and Warehousing Opportunities" },
        ],
        highlight: "Investing in plots at GREENZ – Dholera allows you to become part of Gujarat's evolving smart city landscape and create a valuable asset for the future.Own a Plot Today. Be Part of Tomorrow's Development.",
      },
    ],
  },
  {
    slug: "earth-2-dholera",
    num: "02",  
    title: "EARTH-2 Dholera",
    desc: "Premium Plots for Sale in Dholera, Gujarat EARTH-2 Dholera presents an exciting opportunity to own land in one of India's emerging smart city destinations. With modern infrastructure development, enhanced connectivity and growing industrial opportunities in the region, EARTH-2 is an attractive choice for those seeking long-term land investment.Discover the opportunity to secure your own piece of land and become part of Dholera's evolving urban landscape.Own Your Land. Shape Your Future.",
    image: "/image copy 6.png",
    flip: true,
    subtitle: "Smart City's Urban Backbone",
    description: [
      "EARTH-2 is a plotted development in Dholera, Gujarat, offering plots for residential and long-term investment purposes. With a focus on green surroundings, modern living and growing infrastructure, Greenz Dholera presents an opportunity to own land in one of India's emerging smart city regions and be part of its future development.",
    ],
    stats: [
      { icon: "🚇", value: "METRO", label: "Rapid Transit" },
      { icon: "🌿", value: "GREEN", label: "Eco-Friendly" },
      { icon: "🏙️", value: "SMART", label: "City Connect" },
      { icon: "📈", value: "HIGH ROI", label: "Near Corridor" },
    ],
    bottomBadge: "Dholera Special Investment Region (DSIR)",
    bottomCta: "Invest Today in Plots near Metro Corridor",
    ctaLabel: "VIEW PLOTS NEAR METRO CORRIDOR",
    exploreImages: [
      { src: "/Earth-2_16-9_4K.png",   label: "EARTH-2 Aerial View" },
      { src: "/Earth--2.jpeg",          label: "EARTH-2 Project" },
      { src: "/image2.png",             label: "Plot Layout" },
      { src: "/image4.png",             label: "Green Spaces" },
      { src: "/smart-city.png",         label: "Smart City Vision" },
      { src: "/metro.jpg",              label: "Metro Connectivity" },
    ],
    detailSections: [
      {
        heading: "EARTH-2 Dholera — Premium Plotted Development",
        intro: "EARTH-2 Dholera offers an opportunity to invest in land within the rapidly evolving Dholera region of Gujarat. With emerging infrastructure, planned connectivity and industrial development, the project is positioned for buyers seeking long-term investment opportunities.",
        bullets: [
          { bold: "Strategic Location", rest: "—  Situated in the emerging Dholera development region." },
          { bold: "Premium Land Investment", rest: "— An opportunity to own land for future aspirations." },
          { bold: "Modern Connectivity", rest: "— Potential benefits from upcoming expressway and airport infrastructure." }, 
          { bold: "Growing Development ", rest: "— Supported by the region's expanding industrial and smart city ecosystem." },
          { bold: "Long-Term Potential ", rest: "— An attractive opportunity for investors looking to build their property portfolio." },
        ],
        highlight: " Own a piece of tomorrow with EARTH-2 Dholera. Explore premium land investment opportunities in a region shaped by modern infrastructure, emerging industries and future connectivity.",
      },

                  {
        heading: "Why Invest in Dholera SIR? ",
        intro: "The Dholera Metro Rail is a planned rapid transit system that will serve the Dholera Special Investment Region, connecting it to Ahmedabad and key zones within the smart city.",
        bullets: [
          { bold: "Residential & Commercial Opportunities", rest: "— From homes to retail, offices and hospitality – a complete ecosystem." },
          { bold: "Industrial & Business Growth", rest: "— Ideal for manufacturing, logistics, IT, renewable energy and more." },
          { bold: "High Investment Returns", rest: "— Early mover advantage with strong long-term appreciation potential." },
          { bold: "World-Class Infrastructure", rest: "— Planned urban development, smart utilities and modern industrial ecosystem." },
        ],
        highlight: "Metro rail connectivity is a major driver of real estate appreciation. Plots near planned metro corridors in Dholera are expected to see the highest value growth over the next decade.",
      },



      {
        heading: "Earth-2 Dholera Connectivity & Impact",
        intro: " Earth-2 Dholera offers an opportunity to invest in a rapidly developing region supported by modern infrastructure, emerging industrial hubs and planned transportation networks. Dholera's evolving connectivity is expected to enhance accessibility, economic activity and long-term real estate potential.",
        subsections: [
          {
            subheading: "Key connectivity benefits:",
            bullets: [
              { bold: "Ahmedabad–Dholera Connectivity", rest: "— Improved accessibility through expressway infrastructure and proposed rail connectivity." },
              { bold: "International Airport", rest: "— Enhanced regional and global connectivity through Dholera International Airport." },
              { bold: "Seamless Internal Connectivity", rest: "—  Planned road networks connecting residential, commercial and industrial zones." },
              { bold: "Long-Term Investment Potential:", rest: "— Infrastructure-led development offers opportunities for future land value appreciation." },
              { bold: "Industrial & Economic Growth", rest: "— Emerging opportunities supported by semiconductor projects and industrial development." },
            ],
          },
        ],
        highlight: "Invest Today. Build Tomorrow.Indumaa Evolution brings you plotted investment opportunities in Dholera, designed for those seeking long-term growth in India's emerging smart city destination.",
      },

      



      {
        heading: "EARTH-2 Connectivity & Impact",
        intro: "The metro rail will drastically reduce travel time between Dholera and Ahmedabad, making the city accessible to lakhs of workers, businesses, and residents.",
        subsections: [
          {
            subheading: "Key connectivity benefits:",
            bullets: [
              { bold: "Ahmedabad to Dholera", rest: "— Under 45 minutes via metro" },
              { bold: "Internal connectivity", rest: "— Residential, industrial, and commercial zones linked" },
              { bold: "Airport integration", rest: "— Direct metro link to Dholera International Airport planned" },
            ],
          },
        ],
        highlight: "This is why Indumaa Evolution recommends plots near the metro corridor — early investors in transit-oriented developments historically see 3x to 5x appreciation.",
      },
    ],
  },
  {
    slug: "earth-4-dholera",
    num: "03",
    title: "EARTH-4 Dholera",
    desc: " Premium Plots for Sale in Dholera, Gujarat EARTH-4 Dholera offers an exciting opportunity to invest in land in one of India's emerging smart city regions. With developing infrastructure, improved connectivity and expanding industrial opportunities, Dholera presents promising potential for long-term investment.    Whether you are looking to build your dream home or diversify your investment portfolio, EARTH-4 provides an opportunity to become part of Dholera's developing landscape.Invest Today. Create a Better Tomorrow.",
    image: "/image copy 7.png",
    flip: false,
    subtitle: "India's First Greenfield Smart City",
    brochurePdf: "/Earth_4_Updated.pdf",
    description: [
      "Premium Plots for Sale in Dholera, GujaratEARTH-4 Dholera by Indumaa Evolution offers an exciting opportunity to own land in Gujarat's emerging smart city region. With modern infrastructure development, enhanced connectivity and growing industrial opportunities, EARTH-4 presents a promising destination for long-term land investment.Whether you are planning to build your dream home, diversify your investment portfolio or create a valuable asset for future generations, EARTH-4 Dholera offers an opportunity to be part of Gujarat's evolving urban landscape.Secure Your Land Today. Build Your Future Tomorrow.",
    ],
    stats: [
      { icon: "⚡", value: "24x7", label: "Power Supply" },
      { icon: "🛣️", value: "WIDE", label: "Road Network" },
      { icon: "💻", value: "IT HUB", label: "Command Centre" },
      { icon: "👥", value: "2M+", label: "Future Residents" },
    ],
    bottomBadge: "Dholera Special Investment Region (DSIR)",
    bottomCta: "Invest Today in Residential & Commercial Plots",
    ctaLabel: "VIEW PLOTS IN SMART CITY",
    exploreImages: [
      { src: "/smart-city.png",        label: "EARTH-4 Smart City" },
      { src: "/image copy 4.png",      label: "Project Amenities" },
      { src: "/tata-gate.png",         label: "Tata Electronics Zone" },
      { src: "/airport.png",           label: "Airport Proximity" },
      { src: "/way1.jpg",              label: "Road Infrastructure" },
      { src: "/modi-tata.png",         label: "Government Backing" },
    ],
    detailSections: [
      {
        heading: "EARTH-4 Dholera – Project & Investment Highlights",
        intro: "EARTH-4 Dholera by Indumaa Evolution offers an excellent opportunity to own land in Gujarat'semerging smart city region. Explore plotted investment opportunities supported by the region's infrastructure development and growing economic potential.",
        bullets: [
          { bold: "Premium Plots for Sale", rest: "— Explore land ownership opportunities in Dholera." },
          { bold: "Strategic Location", rest: "— Invest in an emerging smart city region." },
          { bold: "Future Growth Potential", rest: "— Supported by regional infrastructure and industrial development." },
          { bold: "Future Home Planning ", rest: "— Own land for your dream home, subject to applicable approvals." },
          { bold: "Asset Diversification", rest: "— Expand your investment portfolio through land ownership." },
        ],
        highlight: "EARTH-4 Dholera offers an opportunity to invest today and build a strong foundation for tomorrow.",
      },
      {
        heading: "EARTH-4 Dholera — Location & Connectivity",
        intro: "EARTH-2 Dholera presents an exciting land investment opportunity in Gujarat's emerging smart city region. With ongoing infrastructure development, planned transportation networks and expanding industrial opportunities, Dholera is becoming a promising destination for long-term property investment.",
        subsections: [
          {
            subheading: "Key Connectivity Highlights:",
            bullets: [
              { bold: "Ahmedabad–Dholera Expressway", rest: "(approx. 88-109 km, under construction) — travel time will reduce to under 1 hour" },
              { bold: "Dholera International Airport", rest: "— Future domestic and international connectivity." },
              { bold: "Semi-high-speed rail link", rest: "is also planned" },
              { bold: "Dholera SIR ", rest: "An emerging hub for industrial and urban development." },
              { bold: "National Highway Connectivity", rest: " Improved accessibility to surrounding regions." },
            ],
          },
        ],
        highlight: "Discover the potential of land ownership with EARTH-2 Dholera. Invest in a growing destination shaped by modern infrastructure, strategic connectivity and future development.",
      },
      {
        heading: "EARTH-4 Dholera — A Destination for Future Living ",
        bullets: [
          { bold: "", rest: "Two parallel runways (Phase 1: 3,200 m, expandable to 4,000 m class in the future)" },
          { bold: "", rest: "Modern passenger terminal with international standards" },
          { bold: "", rest: "Dedicated cargo apron and cargo-handling facility" },
          { bold: "", rest: "State-of-the-art Air Traffic Control (ATC) tower" },
          { bold: "", rest: "Commercial zone and Aerocity precinct" },
          { bold: "", rest: "Land parcels for hotels and convention centers" },
          { bold: "", rest: "Eco-friendly, sustainable terminal design with green building features" },
          { bold: "", rest: "Direct expressway and rail connectivity planned" },
        ],
      },
      {
        heading: "What Makes EARTH-4 Dholera a Promising Investment?",
        bullets: [
          { bold: "Own a Valuable Asset ", rest: "— Build your property portfolio through land ownership." },
          { bold: "Main anchor of the Delhi-Mumbai Industrial Corridor (DMIC)", rest: "— Dholera is becoming not just a residential city, but a logistics and manufacturing hub" },
          { bold: "Future Lifestyle Opportunities ", rest: " Be part of a region envisioned for modern urban living." },
          { bold: "Long-Term Financial Planning ", rest: " Explore land as part of your future investment strategy." },
          { bold: "Next-Generation Development ", rest: "Discover a destination shaped by innovation, technology and infrastructure." },
          { bold: "Real estate appreciation", rest: "— property values near airports historically increase 2-3x" },
        ],
      },
      {
        heading: "Why EARTH-4 Dholera Is a Smart Investment Choice",
        intro: "Whenever a major airport becomes operational, the fastest growth occurs within a 15-20 km radius — hotels, logistics parks, IT parks, and residential demand all increase simultaneously.",
        subsections: [
          {
            subheading: "What this means for Dholera SIR:",
            bullets: [
              { bold: "Demand for residential plots", rest: "— housing will be needed for airport staff, airline crew, and the logistics workforce" },
              { bold: "Demand for commercial plots", rest: "— hotels, retail, warehousing, freight-forwarding offices, business parks" },
              { bold: "Land value appreciation", rest: "— plots near the airport zone (like Aerocity) are already selling at a premium compared to other SIR sectors" },
              { bold: "Industrial growth", rest: "— semiconductor, electronics, pharma, and agritech units benefit directly from faster cargo movement" },
            ],
          },
        ],
      },
      {
        heading: "EARTH-4 Dholera — Building Tomorrow's Possibilities",
        intro: "Aerocity is being developed near Dholera International Airport — an integrated commercial zone with direct connectivity to the airport.\nFacilities planned in Aerocity:",
        bullets: [
          { bold: "", rest: "Business hotels and convention centers" },
          { bold: "", rest: "Retail and shopping complexes" },
          { bold: "", rest: "Corporate offices and IT parks" },
          { bold: "", rest: "Logistics and warehousing zones" },
          { bold: "", rest: "Hospitality training centers" },
          { bold: "", rest: "Staff housing colonies" },
        ],
        highlight: "Take the first step towards your future with Indumaa Evolution. Explore available plots at EARTH-4 Dholera and discover the possibilities of land ownership.",
      },
    ],
  },
  
   {
    slug: "samridhhi-dholera",
    num: "04",
    title: "Samridhhi Dholera",
    desc: "Premium Plots for Sale in Dholera, Gujarat Samridhhi – Dholera offers an exceptional opportunity to own land in one of India's emerging smart city regions. With developing infrastructure, excellent connectivity potential and growing industrial opportunities, Dholera presents a promising destination for long-term investment.Whether you are planning to build your dream home or create a valuable asset for the future, Samridhhi – Dholera offers an opportunity to be part of Gujarat's evolving development journey.Invest in Land. Build a Prosperous Future.",
    image: "/image copy 8.png",
    flip: true,
    subtitle: "Smart City's Urban Backbone",
    brochurePdf: "/Samridhhi_Trade_Park_Updated (1).pdf",
    description: [
      "EARTH-2 is a plotted development in Dholera, Gujarat, offering plots for residential and long-term investment purposes. With a focus on green surroundings, modern living and growing infrastructure, Greenz Dholera presents an opportunity to own land in one of India's emerging smart city regions and be part of its future development.",
    ],
    stats: [
      { icon: "🚇", value: "METRO", label: "Rapid Transit" },
      { icon: "🌿", value: "GREEN", label: "Eco-Friendly" },
      { icon: "🏙️", value: "SMART", label: "City Connect" },
      { icon: "📈", value: "HIGH ROI", label: "Near Corridor" },
    ],
    bottomBadge: "Dholera Special Investment Region (DSIR)",
    bottomCta: "Invest Today in Plots near Metro Corridor",
    ctaLabel: "VIEW PLOTS NEAR METRO CORRIDOR",
    exploreImages: [
      { src: "/image copy 11.png",             label: "Samridhhi Site" },
      { src: "/image copy 12.png",      label: "Project Overview" },
      { src: "/image copy 13.png",      label: "Master Plan" },
      { src: "/villas.png",            label: "Villa Plots" },
      { src: "/smart-city.png",        label: "Smart City Zone" },
      { src: "/way1.jpg",              label: "Road Connectivity" },
    ],
    detailSections: [
      {
        heading: "About Us",
        intro: " Samriddhi Trade Park is a thoughtfully planned commercial plotting project by Shivay Buildcon LLP, located at Zankhi, Survey No. 418, T.P. No. 6, Dholera, Gujarat.Designed to support modern businesses and investment opportunities, the project offers well-planned commercial plots suitable for entrepreneurs, business owners and investors looking to establish their presence in an emerging economic destination.",
        bullets: [
          { bold: "Strategic Location", rest: "— Located in Zankhi, Dholera, Gujarat." },
          { bold: "Commercial Plots", rest: "— Thoughtfully planned spaces for commercial development." },
          { bold: "Business Opportunities", rest: "— Potential for retail outlets, showrooms, offices and other commercial establishments, subject to permitted land use." },
          { bold: "Future-Focused Development ", rest: "—Designed to meet evolving business requirements."},
        ],
        highlight: "Samriddhi Trade Park offers an opportunity to establish your business and become part of Dholera’s evolving commercial landscape.",
      },

            {
        heading: "Why Invest in Dholera SIR? ",
        intro: "The Dholera Metro Rail is a planned rapid transit system that will serve the Dholera Special Investment Region, connecting it to Ahmedabad and key zones within the smart city.",
        bullets: [
          { bold: "Residential & Commercial Opportunities", rest: "— From homes to retail, offices and hospitality – a complete ecosystem." },
          { bold: "Industrial & Business Growth", rest: "— Ideal for manufacturing, logistics, IT, renewable energy and more." },
          { bold: "High Investment Returns", rest: "— Early mover advantage with strong long-term appreciation potential." },
          { bold: "World-Class Infrastructure", rest: "— Planned urban development, smart utilities and modern industrial ecosystem." },
        ],
        highlight: "Metro rail connectivity is a major driver of real estate appreciation. Plots near planned metro corridors in Dholera are expected to see the highest value growth over the next decade.",
      },



      {
        heading: "Samridhhi Dholera Connectivity & Impact",
        intro: " Samridhhi Dholera offers an opportunity to invest in a rapidly developing region supported by modern infrastructure, emerging industrial hubs and planned transportation networks. Dholera's evolving connectivity is expected to enhance accessibility, economic activity and long-term real estate potential.",
        subsections: [
          {
            subheading: "Key connectivity benefits:",
            bullets: [
              { bold: "Ahmedabad–Dholera Connectivity", rest: "— Improved accessibility through expressway infrastructure and proposed rail connectivity." },
              { bold: "International Airport", rest: "— Enhanced regional and global connectivity through Dholera International Airport." },
              { bold: "Seamless Internal Connectivity", rest: "—  Planned road networks connecting residential, commercial and industrial zones." },
              { bold: "Long-Term Investment Potential:", rest: "— Infrastructure-led development offers opportunities for future land value appreciation." },
              { bold: "Industrial & Economic Growth", rest: "— Emerging opportunities supported by semiconductor projects and industrial development." },
            ],
          },
        ],
        highlight: "Invest Today. Build Tomorrow.Indumaa Evolution brings you plotted investment opportunities in Dholera, designed for those seeking long-term growth in India's emerging smart city destination.",
      },
      
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

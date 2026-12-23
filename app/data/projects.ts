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
  detailSections?: DetailSection[];
}

export const projects: Project[] = [
  {
    slug: "dholera-international-airport",
    num: "01",
    title: "Dholera International Airport",
    desc: "The upcoming Dholera International Airport is one of the most important infrastructure projects in the region. It is expected to boost business activities, improve connectivity, and attract national and international investments to Dholera.",
    image: "/airport.png",
    flip: false,
    subtitle: "Gujarat's Largest Aviation Project",
    description: [
      "Dholera International Airport is being developed within the Dholera Special Investment Region (DSIR) under the supervision of the Airports Authority of India (AAI). The Phase 1 runway has already been completed, calibration flights have successfully landed, and the project has entered its final stage before commercial operations.",
      "This means the airport is no longer just a proposal—it is becoming a reality. As seen with major airport developments worldwide, nearby land values typically rise as connectivity improves. That is why investors are increasingly choosing Indumaa Evolution for government-approved residential and commercial plots near Dholera International Airport.",
    ],
    stats: [
      { icon: "✈️", value: "3,200 MTR", label: "Runway Code 4E" },
      { icon: "🏛️", value: "INTL STD", label: "Passenger Terminal" },
      { icon: "📦", value: "CARGO", label: "Dedicated Facility" },
      { icon: "📍", value: "STRATEGIC", label: "Within Dholera SIR" },
    ],
    bottomBadge: "Dholera Special Investment Region (DSIR)",
    bottomCta: "Invest Today in Residential & Commercial Plots near Dholera Airport",
    ctaLabel: "VIEW PLOTS NEAR DHOLERA AIRPORT",
    detailSections: [
      {
        heading: "Dholera International Airport — Latest Construction Status (2026)",
        intro: 'Many people ask — "Has the Dholera airport been completed?" The direct answer is: it is very close, and construction is moving at a rapid pace.',
        bullets: [
          { bold: "Phase 1 civil work completed", rest: "— December 2025" },
          { bold: "Calibration flights", rest: "— Successfully conducted in January-February 2026, confirming that runway, navigation, and safety systems are fully operational" },
          { bold: "First calibration aircraft landed", rest: "— Early June 2026, officially confirmed by AAI" },
          { bold: "Cargo operations", rest: "— Target to start by mid-to-late 2026" },
          { bold: "Passenger flights (Phase 1)", rest: "— Expected by end of 2026 (AAI has not locked the final date yet, so this is a target, not a guarantee)" },
        ],
        highlight: "In simple words — the airport has moved from planning documents to reality on the ground. And this is exactly the phase when land demand and prices in Dholera rise rapidly.",
      },
      {
        heading: "Dholera International Airport Location & Connectivity",
        intro: "Dholera International Airport is located near Navagam village, Dholera Taluka, Ahmedabad district — within the Dholera SIR. It is approximately 20-25 km from the Dholera Activation Area and roughly 100 km from Ahmedabad.",
        subsections: [
          {
            subheading: "How will connectivity work:",
            bullets: [
              { bold: "Ahmedabad–Dholera Expressway", rest: "(approx. 88-109 km, under construction) — travel time will reduce to under 1 hour" },
              { bold: "NH-751", rest: "— direct road connection" },
              { bold: "Semi-high-speed rail link", rest: "is also planned" },
            ],
          },
        ],
        highlight: "This is why Indumaa Evolution focuses on residential and commercial plots near the expressway and airport corridor — because where connectivity is best, appreciation is fastest.",
      },
      {
        heading: "World-Class Infrastructure At Dholera Airport",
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
        heading: "What Difference Will Dholera Airport Make?",
        bullets: [
          { bold: "Reduced load on Ahmedabad airport", rest: "— which is already operating near capacity" },
          { bold: "Main anchor of the Delhi-Mumbai Industrial Corridor (DMIC)", rest: "— Dholera is becoming not just a residential city, but a logistics and manufacturing hub" },
          { bold: "Direct air-cargo access for industries", rest: "like the Tata Electronics semiconductor plant" },
          { bold: "India's aviation industry contributes ~1.5% to GDP", rest: "and employs lakhs of people — this new international airport will strengthen this base" },
          { bold: "Makes Gujarat a second major aviation hub", rest: "alongside Ahmedabad" },
          { bold: "Real estate appreciation", rest: "— property values near airports historically increase 2-3x" },
        ],
      },
      {
        heading: "Why Buying A Plot Near Dholera Airport Is A Smart Move",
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
        heading: "Aerocity — A New Hub Near Dholera Airport",
        intro: "Aerocity is being developed near Dholera International Airport — an integrated commercial zone with direct connectivity to the airport.\nFacilities planned in Aerocity:",
        bullets: [
          { bold: "", rest: "Business hotels and convention centers" },
          { bold: "", rest: "Retail and shopping complexes" },
          { bold: "", rest: "Corporate offices and IT parks" },
          { bold: "", rest: "Logistics and warehousing zones" },
          { bold: "", rest: "Hospitality training centers" },
          { bold: "", rest: "Staff housing colonies" },
        ],
        highlight: "That's why Indumaa Evolution also offers plots in the Aerocity zone — because once the airport becomes operational, this area will develop the fastest.",
      },
    ],
  },
  {
    slug: "dholera-metro-rail",
    num: "02",
    title: "Dholera Metro Rail",
    desc: "The Dholera Metro Rail project aims to provide fast, reliable, and eco-friendly urban transport within the smart city. It will connect key zones including residential, industrial, and commercial areas, making commuting seamless.",
    image: "/metro.jpg",
    flip: true,
    subtitle: "Smart City's Urban Backbone",
    description: [
      "The Dholera Metro Rail project is a key pillar of the smart city's urban mobility plan. It will connect the residential zones, industrial hubs, and commercial districts with a fast, reliable, and eco-friendly transit system.",
      "With the metro rail in place, commute times will drastically reduce, making Dholera an even more attractive destination for businesses and residents. Properties near metro corridors have historically seen the highest appreciation, making now the ideal time to invest.",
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
    detailSections: [
      {
        heading: "Dholera Metro Rail — Project Status (2026)",
        intro: "The Dholera Metro Rail is a planned rapid transit system that will serve the Dholera Special Investment Region, connecting it to Ahmedabad and key zones within the smart city.",
        bullets: [
          { bold: "Total corridor length", rest: "— Approximately 110 km planned across multiple phases" },
          { bold: "Phase 1 alignment", rest: "— Connecting Dholera Activation Area to major residential and industrial zones" },
          { bold: "Integration", rest: "— Will connect with Ahmedabad Metro and national rail network" },
          { bold: "Funding", rest: "— Central government backed under DMIC (Delhi Mumbai Industrial Corridor) project" },
        ],
        highlight: "Metro rail connectivity is a major driver of real estate appreciation. Plots near planned metro corridors in Dholera are expected to see the highest value growth over the next decade.",
      },
      {
        heading: "Metro Rail Connectivity & Impact",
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
    slug: "dholera-smart-city-infrastructure",
    num: "03",
    title: "Dholera Smart City Infrastructure",
    desc: "Dholera SIR is being developed as a greenfield smart city with world-class infrastructure — 24x7 power supply, underground utilities, wide roads, and a robust IT backbone for seamless governance and living.",
    image: "/smart-city.png",
    flip: false,
    subtitle: "India's First Greenfield Smart City",
    description: [
      "Dholera SIR is India's first and largest greenfield smart city, spread over 920 sq. km with a development area of 422 sq. km. It is being built from scratch with world-class infrastructure including 24x7 power supply, underground utilities, wide arterial roads, and an integrated IT command centre.",
      "The city's master plan is designed to accommodate over 2 million residents and generate 800,000+ jobs by 2040. With central government backing and DMIC funding, Dholera is not just a vision — it is an infrastructure reality unfolding right now.",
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
    detailSections: [
      {
        heading: "Dholera Smart City — Infrastructure Status (2026)",
        intro: "Dholera SIR's infrastructure development is well underway. The city is being built in phases, with the Activation Area seeing the most rapid development as of 2026.",
        bullets: [
          { bold: "Road network", rest: "— 100+ km of wide roads laid in Activation Area" },
          { bold: "Underground utilities", rest: "— Water, sewage, and electricity lines being installed underground" },
          { bold: "24x7 power supply", rest: "— Dedicated power grid operational in Activation Area" },
          { bold: "IT & telecom backbone", rest: "— Fibre optic network laid across key zones" },
          { bold: "Command & Control Centre", rest: "— Operational for smart city management" },
        ],
        highlight: "Infrastructure is the foundation of real estate value. Dholera's world-class infrastructure is being built right now — and plots in the Activation Area are seeing the fastest appreciation.",
      },
      {
        heading: "Why Dholera SIR is Different from Other Smart City Projects",
        intro: "Unlike many smart city projects that exist only on paper, Dholera has actual central government funding, land acquisition completed, and visible on-ground construction.",
        subsections: [
          {
            subheading: "Key differentiators:",
            bullets: [
              { bold: "920 sq. km total area", rest: "— Largest greenfield smart city in the world" },
              { bold: "Central government backing", rest: "— Part of DMIC, funded by Union Budget" },
              { bold: "GIFT City proximity", rest: "— Only 80 km from India's first operational smart city" },
              { bold: "Airport + Metro + Expressway", rest: "— All three planned and under development simultaneously" },
            ],
          },
        ],
        highlight: "This is why Indumaa Evolution invests in plots within and near Dholera SIR — the fundamentals are strong, the infrastructure is real, and the opportunity window is now.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

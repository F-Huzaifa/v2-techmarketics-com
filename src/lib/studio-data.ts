export const contact = {
  email: "huzaifa@techmarketics.studio",
  phone: "+91 9043571021",
  whatsapp: "https://wa.me/919043571021",
};

export const categories = [
  "All",
  "Digital Marketing",
  "Web & App Dev",
  "Graphic Design",
  "Video Editing",
] as const;
export type Category = (typeof categories)[number];

export const services = [
  {
    number: "01",
    title: "Digital Marketing & Performance Growth",
    short: "Digital Marketing",
    description:
      "Turn attention into acquisition. Data-led campaigns that connect your brand to the right people—and turn them into customers.",
    deliverables: [
      "SEO",
      "Meta & Google Ads",
      "Social Media",
      "GA4 & Analytics",
      "Email & WhatsApp",
      "Content Strategy",
    ],
  },
  {
    number: "02",
    title: "Web & App Design and Development",
    short: "Web & App Dev",
    description:
      "Digital experiences built to do more. Beautiful, fast, intuitive websites and applications engineered around your business.",
    deliverables: [
      "Business Websites",
      "Web Applications",
      "Mobile Apps",
      "UI/UX Systems",
      "Landing Pages",
      "Speed Optimization",
    ],
  },
  {
    number: "03",
    title: "Graphic Design & Brand Identity",
    short: "Graphic Design",
    description:
      "Distinct by design. Cohesive visual identities that give your business a recognizable voice and a lasting presence.",
    deliverables: [
      "Logo & Visual Identity",
      "Brand Guidelines",
      "Pitch Decks",
      "Social Creatives",
      "Packaging & Covers",
    ],
  },
  {
    number: "04",
    title: "Video Editing & Content Production",
    short: "Video Editing",
    description:
      "Stories that stop the scroll. High-retention videos and motion-led content that make every second work harder.",
    deliverables: [
      "Reels & Shorts",
      "Brand Videos",
      "Motion Graphics",
      "Ad Creatives",
      "Post-Production",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  categories: Category[];
  industry: string;
  summary: string;
  overview: string;
  delivered: string[];
  tools: string[];
  impact: string;
};

export const projects: Project[] = [
  {
    id: "propvista",
    title: "PropVista Realty Platform",
    categories: ["Web & App Dev"],
    industry: "Real Estate",
    summary: "A clearer path from property discovery to qualified inquiry.",
    overview:
      "A property discovery concept that brings thoughtful design and smart search together. The platform makes complex listings feel simple, helping buyers find a home with confidence.",
    delivered: [
      "Responsive property discovery platform",
      "Custom UI/UX and smart search filters",
      "GTM event tracking architecture",
    ],
    tools: ["React", "Figma", "Google Tag Manager"],
    impact:
      "Designed for high-speed discovery, intuitive filtering, and measurable inquiry journeys.",
  },
  {
    id: "scalecart",
    title: "ScaleCart D2C Growth Engine",
    categories: ["Digital Marketing"],
    industry: "E-Commerce",
    summary: "Full-funnel acquisition. More clarity at every conversion.",
    overview:
      "An integrated growth concept for a direct-to-consumer brand, connecting paid acquisition, creative testing and conversion analytics into one measurable system.",
    delivered: [
      "Meta and Google Ads funnel strategy",
      "Audience and creative testing framework",
      "Conversion analytics and reporting",
    ],
    tools: ["Meta Ads", "Google Ads", "GA4"],
    impact: "A measurement-first acquisition system built to reduce CAC and make ROAS actionable.",
  },
  {
    id: "apex",
    title: "Apex Studio Brand Identity",
    categories: ["Graphic Design"],
    industry: "Architecture & Design",
    summary: "An architectural practice, expressed with quiet confidence.",
    overview:
      "A complete identity concept for an architecture practice. The system draws on structural geometry, purposeful typography and a restrained editorial palette.",
    delivered: [
      "Logo grid and visual identity",
      "Typography and brand guidelines",
      "Investor pitch deck and stationery",
    ],
    tools: ["Illustrator", "Figma", "InDesign"],
    impact:
      "One consistent visual language across brand touchpoints, presentations and communications.",
  },
  {
    id: "urbanvibe",
    title: "UrbanVibe High-Retention Reels",
    categories: ["Video Editing"],
    industry: "Lifestyle & Retail",
    summary: "Culture in motion. Content made to keep people watching.",
    overview:
      "A short-form social content concept for a lifestyle brand. Dynamic visual hooks and carefully timed cuts create a recognizable series built around audience attention.",
    delivered: [
      "Short-form reels and social edits",
      "Motion captions and visual hooks",
      "Retention-led pacing and sound design",
    ],
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
    impact:
      "A cohesive, mobile-first content series designed for stronger retention and brand recall.",
  },
  {
    id: "finedge",
    title: "FinEdge Corporate Web Redesign",
    categories: ["Web & App Dev", "Graphic Design"],
    industry: "Finance",
    summary: "Enterprise trust meets a more considered digital experience.",
    overview:
      "An editorial website concept for a financial consultancy, pairing a confident brand system with accessible service information and focused lead capture.",
    delivered: [
      "Corporate website and UI/UX",
      "Refined visual identity",
      "Qualified lead capture journeys",
    ],
    tools: ["Figma", "React", "GA4"],
    impact:
      "A faster, clearer digital presence built around credibility and high-intent conversations.",
  },
  {
    id: "aura",
    title: "Aura Launch Funnel & Creatives",
    categories: ["Digital Marketing", "Video Editing"],
    industry: "Consumer Brand",
    summary: "A connected launch—from first impression to purchase intent.",
    overview:
      "A consumer-brand launch concept connecting motion-led creative, high-converting landing pages and conversational follow-up into one cohesive funnel.",
    delivered: [
      "Video acquisition creatives",
      "Campaign landing pages",
      "WhatsApp automation strategy",
    ],
    tools: ["Meta Ads", "After Effects", "Google Tag Manager"],
    impact:
      "A unified launch journey with consistent messaging and measurable steps from discovery to inquiry.",
  },
];

export function filterProjects(category: Category) {
  return category === "All"
    ? projects
    : projects.filter((project) => project.categories.includes(category));
}

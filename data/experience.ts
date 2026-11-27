/**
 * Work experience, certifications and education.
 */
export type Role = {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
};

export const roles: Role[] = [
  {
    id: "royal-cargo",
    title: "Digital Marketing Executive",
    company: "Royal Cargo LLC",
    location: "Dubai, UAE",
    period: "Present",
    current: true,
    summary:
      "Owning the day-to-day digital presence of the business: paid media, search, social and lead nurturing.",
    highlights: [
      "Plan and manage Meta Ads and Google Ads campaigns end to end: audience targeting, budget allocation and performance optimization.",
      "Implement on-page and off-page SEO for the company website: keywords, meta tags, internal linking, backlink outreach and directory submissions.",
      "Run keyword research and competitor analysis to guide both SEO and ad strategy.",
      "Plan, schedule and manage social media content, with community engagement.",
      "Design marketing posters and social creatives in Canva; edit reels and campaign video in CapCut and Canva.",
      "Execute email marketing (Mailchimp) and WhatsApp campaigns (WhatChimp) to nurture leads and improve retention.",
    ],
    tags: ["Meta Ads", "Google Ads", "SEO", "Social Media", "Creative", "Email & WhatsApp"],
  },
  {
    id: "schneider",
    title: "Production Field Intern",
    company: "Schneider Electric",
    location: "Bengaluru, India",
    period: "Nov 2024 – Jun 2025",
    summary:
      "Quality and inspection work on a fast-paced production line, where the analytical habits I now bring to marketing were built.",
    highlights: [
      "Conducted quality audits on PCBA boards as part of daily production-line inspections.",
      "Diagnosed and resolved production defects, tracing symptoms back to causes.",
      "Maintained QC documentation workflows with cross-functional teams.",
      "Applied a process-optimization mindset to keep the line moving.",
    ],
    tags: ["Quality Audits", "Defect Analysis", "Process Optimization", "Documentation"],
  },
];

/** The "engineering → marketing" bridge shown beneath the experience timeline. */
export const transferable = [
  {
    from: "Quality audits",
    to: "SEO & website audits",
    text: "Inspecting systematically against a standard, then writing up what needs fixing.",
  },
  {
    from: "Defect diagnosis",
    to: "Campaign troubleshooting",
    text: "Working backwards from a symptom, like weak click-through, to the actual cause.",
  },
  {
    from: "Data-driven thinking",
    to: "Performance reporting",
    text: "Letting numbers, not opinions, decide what gets changed next.",
  },
  {
    from: "Process optimization",
    to: "Conversion optimization",
    text: "Removing friction from a flow so more people reach the end of it.",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  focus: string;
  /** Optional verification / credential link. */
  url?: string;
};

export const certifications: Certification[] = [
  {
    title: "Google Digital Marketing & E-Commerce Professional Certificate",
    issuer: "Google / Coursera",
    focus: "Full-funnel digital marketing and e-commerce fundamentals",
  },
  {
    title: "IBM Digital Marketing & Growth Hacking with GenAI",
    issuer: "IBM",
    focus: "Growth experimentation with generative AI",
  },
  {
    title: "SEO Mastery (GenAI & GEO)",
    issuer: "Online programme",
    focus: "Search optimization for generative engines",
  },
  {
    title: "Python Django Full Stack Development",
    issuer: "STED Council",
    focus: "Full-stack web development foundations",
  },
];

export type Education = {
  title: string;
  institution: string;
  period: string;
  note?: string;
};

export const education: Education[] = [
  {
    title: "Advanced Digital Marketing Course",
    institution: "Clear My Course Academy, Kerala",
    period: "Dec 2025 – Jun 2026",
  },
  {
    title: "B.Tech, Electronics & Communication Engineering",
    institution: "LBS College of Engineering, Kasaragod, Kerala",
    period: "2020 – 2023",
  },
  {
    title: "Diploma, Computer Engineering",
    institution: "Government Polytechnic College, Kasaragod, Kerala",
    period: "2017 – 2020",
  },
];

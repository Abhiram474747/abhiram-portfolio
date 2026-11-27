/**
 * Core personal details used across the site (hero, nav, contact, SEO metadata).
 * Edit values here — nothing else needs to change.
 */
export const profile = {
  name: "Abhiram K",
  shortName: "Abhiram",
  initials: "AK",
  role: "Digital Marketing Specialist",
  titleLine: "Digital Marketing Specialist | SEO | Performance Marketing | Growth Strategy",
  location: "Dubai, UAE",
  email: "abhiramkkeloth2525@gmail.com",
  phone: "+971 50 470 8798",
  phoneHref: "tel:+971504708798",
  linkedin: "https://linkedin.com/in/abhiram-k047",
  linkedinLabel: "linkedin.com/in/abhiram-k047",
  /** File lives in /public. Replace the PDF there to update the download. */
  resume: "/Abhiram_K_Resume.pdf",
  availability: "Open to Digital Marketing Opportunities",
  languages: [
    { name: "English", level: "Professional" },
    { name: "Hindi", level: "Intermediate" },
    { name: "Malayalam", level: "Native" },
  ],
  /** Used for canonical URLs / Open Graph. Set NEXT_PUBLIC_SITE_URL in production. */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.NODE_ENV === "production"
      ? "https://abhiram-portfolio.abhiramk.workers.dev" // replace with your custom domain when you add one
      : "http://localhost:3000"),
  seo: {
    title: "Abhiram K — Digital Marketing Specialist in Dubai | SEO, Google Ads & Meta Ads",
    description:
      "Abhiram K is a Dubai-based digital marketing specialist focused on SEO, Google Ads, Meta Ads, content strategy and website optimization that turns digital strategy into measurable growth.",
  },
} as const;

export const heroCopy = {
  greeting: "HELLO, I'M ABHIRAM K",
  headline: ["Turning Digital", "Strategies Into", "Measurable Growth."],
  support:
    "I plan and run paid campaigns, build organic search visibility, shape content and fix the websites behind them. SEO, performance advertising and content strategy, joined up and tracked properly.",
};

export const aboutCopy = {
  heading: "Engineer by training. Marketer by choice.",
  pullQuote:
    "Debugging a production line and debugging a funnel feel surprisingly alike: find the pattern, test the cause, fix the process.",
  paragraphs: [
    "I studied electronics and communication engineering, then spent time on a production line at Schneider Electric auditing PCBA boards and tracing defects back to their root cause. That work taught me to question assumptions and let the data point to the problem.",
    "Digital marketing gave me the same satisfaction, clear cause and effect, with room for creative work too. At Royal Cargo LLC in Dubai I manage Meta Ads and Google Ads campaigns, handle on-page and off-page SEO, plan social content, design creatives, edit video and run email and WhatsApp campaigns. I get to see how every piece affects the next.",
    "Right now I'm going deeper into AI-powered marketing and GEO (Generative Engine Optimization): how content gets discovered, summarised and recommended by generative search tools, and what that means for brands that want to be found.",
  ],
  highlights: [
    {
      icon: "briefcase",
      title: "Hands-on, in Dubai",
      text: "Working inside a real business, running live campaigns and a live website.",
    },
    {
      icon: "search",
      title: "SEO & performance",
      text: "Organic visibility and paid acquisition planned as one system, not two silos.",
    },
    {
      icon: "palette",
      title: "Creative content",
      text: "Posters, social creatives and video edits built in Canva and CapCut.",
    },
    {
      icon: "gauge",
      title: "Data-driven tuning",
      text: "GA4, Search Console and campaign data guide what gets changed next.",
    },
    {
      icon: "mouse",
      title: "Websites that convert",
      text: "Landing page and on-site improvements aimed at turning visits into leads.",
    },
    {
      icon: "sparkles",
      title: "AI & GEO curious",
      text: "Using ChatGPT, Claude and Gemini in workflows, and studying GEO.",
    },
  ],
} as const;

export type TimelineKind = "education" | "work" | "training";

/** Compact journey timeline shown in the About section. */
export const journey: { period: string; title: string; place: string; kind: TimelineKind }[] = [
  {
    period: "2017 – 2020",
    title: "Diploma, Computer Engineering",
    place: "Government Polytechnic College, Kasaragod",
    kind: "education",
  },
  {
    period: "2020 – 2023",
    title: "B.Tech, Electronics & Communication",
    place: "LBS College of Engineering, Kasaragod",
    kind: "education",
  },
  {
    period: "Nov 2024 – Jun 2025",
    title: "Production Field Intern",
    place: "Schneider Electric, Bengaluru",
    kind: "work",
  },
  {
    period: "Dec 2025 – Jun 2026",
    title: "Advanced Digital Marketing Course",
    place: "Clear My Course Academy, Kerala",
    kind: "training",
  },
  {
    period: "Present",
    title: "Digital Marketing Executive",
    place: "Royal Cargo LLC, Dubai",
    kind: "work",
  },
];

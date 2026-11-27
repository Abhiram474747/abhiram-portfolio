/**
 * MARKETING PROJECTS & CASE STUDIES
 *
 * The first three come from the resume and are practice projects (sample websites / mock campaigns),
 * so they are labelled honestly. Add real client work by appending an object — set `type: "Client work"`.
 *
 * RESULTS: keep `results.metrics` empty until you have real, verifiable numbers. While it is empty
 * the section shows an "add results" notice instead of invented figures.
 * Example once you have data:
 *   metrics: [{ label: "Organic clicks", value: "+0%", note: "GSC, last 3 months vs previous" }]
 */
export type CaseStudy = {
  id: string;
  title: string;
  type: "Practice project" | "Client work";
  icon: string;
  overview: string;
  objective: string;
  strategy: string[];
  execution: string[];
  tools: string[];
  results: {
    summary?: string;
    metrics: { label: string; value: string; note?: string }[];
  };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "seo-optimization",
    title: "SEO Optimization Project",
    type: "Practice project",
    icon: "search",
    overview:
      "An end-to-end on-page SEO exercise on sample websites, covering keyword discovery, page optimization and performance monitoring.",
    objective:
      "Identify high-intent keyword opportunities and make sample pages clearer to both search engines and readers.",
    strategy: [
      "Research keywords in SEMrush and Ahrefs, prioritising search intent over raw volume.",
      "Map target keywords to specific pages so each page has one clear job.",
      "Set on-page standards for titles, descriptions and heading hierarchy.",
    ],
    execution: [
      "Optimised title tags and meta descriptions for target pages.",
      "Restructured header hierarchy and tightened on-page content.",
      "Added internal links between related pages.",
      "Tracked indexing status and organic performance in Google Search Console and GA4.",
    ],
    tools: ["SEMrush", "Ahrefs", "Google Search Console", "Google Analytics 4"],
    results: { summary: "", metrics: [] },
  },
  {
    id: "google-ads-planning",
    title: "Google Ads Campaign Planning",
    type: "Practice project",
    icon: "target",
    overview:
      "Planning of search campaigns for lead generation, from account structure to ad copy and landing page strategy, built as mock campaigns.",
    objective:
      "Design a search campaign structure that groups keywords by intent and sends the right audience to a page built to convert.",
    strategy: [
      "Analyse keyword intent to separate research queries from buying queries.",
      "Segment audiences and apply budget allocation principles across campaigns.",
      "Study competitor positioning and messaging to find an angle worth bidding on.",
    ],
    execution: [
      "Built sample search campaign and ad group structures around intent themes.",
      "Wrote ad copy variations for mock campaigns.",
      "Outlined landing-page-focused strategies for lead generation and conversion rate optimization.",
    ],
    tools: ["Google Ads", "Competitor research"],
    results: { summary: "", metrics: [] },
  },
  {
    id: "ai-content-strategy",
    title: "AI-Powered Content Strategy",
    type: "Practice project",
    icon: "bot",
    overview:
      "A content planning workflow that uses generative AI to speed up research and structure while keeping a human editor in charge of quality.",
    objective:
      "Build a repeatable process for turning topic research into a content calendar and search-ready pages.",
    strategy: [
      "Use ChatGPT, Claude and Gemini for topic exploration and outlining.",
      "Organise topics into clusters around core themes to build topical depth.",
      "Define an on-page optimization checklist to apply to every draft.",
    ],
    execution: [
      "Developed topic clusters and supporting subtopics.",
      "Created a content calendar to schedule and track publishing.",
      "Streamlined on-page optimization into a repeatable workflow.",
    ],
    tools: ["ChatGPT", "Claude", "Gemini"],
    results: { summary: "", metrics: [] },
  },
];

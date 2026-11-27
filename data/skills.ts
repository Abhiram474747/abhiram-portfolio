/**
 * Expertise categories + tools.
 * Add a skill by appending to a category's `skills` array. Add a category by adding a new object.
 * `icon` must be a key of `iconMap` in components/ui/Icon.tsx.
 */
export type Skill = { name: string; note: string };

export type SkillCategory = {
  id: string;
  title: string;
  tagline: string;
  icon: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "seo",
    title: "SEO & Organic Growth",
    tagline: "Visibility that compounds: found by the right people, for the right searches.",
    icon: "search",
    skills: [
      { name: "On-Page SEO", note: "Titles, meta, headings, content and internal links." },
      { name: "Off-Page SEO", note: "Backlink outreach, directories and authority building." },
      { name: "Technical SEO", note: "Crawling, indexing, site structure and page health." },
      { name: "Local SEO", note: "Local listings and signals for location-based search." },
      { name: "Keyword Research", note: "High-intent opportunities mapped to real pages." },
      { name: "SEO Audits", note: "Structured reviews that end in a prioritised fix list." },
      { name: "Competitor Analysis", note: "What rivals rank for, and where the gaps are." },
      { name: "Link Building", note: "Earning relevant links that support rankings." },
      { name: "GEO", note: "Content built to be surfaced by generative search." },
    ],
  },
  {
    id: "paid",
    title: "Paid Advertising",
    tagline: "Budget aimed at qualified demand, then tuned with evidence.",
    icon: "target",
    skills: [
      { name: "Google Ads", note: "Search campaigns built around keyword intent." },
      { name: "Search Engine Marketing", note: "Paid search strategy from structure to ad copy." },
      { name: "Meta Ads", note: "Facebook and Instagram campaigns for lead generation." },
      { name: "PPC Campaign Management", note: "Setup, budgets, monitoring and reporting." },
      { name: "Audience Targeting", note: "Segmenting audiences so the message fits the person." },
      { name: "Campaign Optimization", note: "Iterating on targeting, copy and spend." },
    ],
  },
  {
    id: "content",
    title: "Content & Social Media",
    tagline: "Consistent, on-brand content that gives people a reason to follow.",
    icon: "palette",
    skills: [
      { name: "Social Media Marketing", note: "Planning, scheduling and community engagement." },
      { name: "Content Strategy", note: "Topics and formats tied to business goals." },
      { name: "Content Calendars", note: "A steady publishing rhythm, planned ahead." },
      { name: "Canva Creative Design", note: "Posters and social creatives for campaigns." },
      { name: "Video Editing", note: "Reels and campaign video, raw footage to publish-ready." },
      { name: "Instagram & Facebook Marketing", note: "Platform-native content and engagement." },
    ],
  },
  {
    id: "automation",
    title: "Automation & Lead Generation",
    tagline: "Turning interest into conversations, and conversations into customers.",
    icon: "mail",
    skills: [
      { name: "Email Marketing", note: "Campaigns and nurture flows through Mailchimp." },
      { name: "WhatsApp Marketing", note: "Broadcast and follow-up campaigns through WhatChimp." },
      { name: "Lead Nurturing", note: "Keeping prospects warm until they are ready." },
      { name: "Landing Page Optimization", note: "Clear offers, focused layouts, fewer drop-offs." },
      { name: "Conversion Rate Optimization", note: "Testing what moves visitors to act." },
    ],
  },
];

export type Tool = {
  name: string;
  /** Key into data/tool-icons.ts. If omitted, a monogram badge is rendered. */
  icon?: string;
  /** Text for the monogram badge when there is no icon (1-3 characters). */
  mark?: string;
  /** What the tool is used for. */
  use: string;
  group: "Analytics & SEO" | "Advertising" | "Content & Creative" | "Marketing Automation" | "AI & Build";
};

export const tools: Tool[] = [
  { name: "Google Analytics 4", icon: "ga4", use: "Traffic & conversion tracking", group: "Analytics & SEO" },
  { name: "Google Search Console", icon: "gsc", use: "Indexing & search performance", group: "Analytics & SEO" },
  { name: "SEMrush", icon: "semrush", use: "Keyword & competitor research", group: "Analytics & SEO" },
  { name: "Ahrefs", mark: "Ah", use: "Backlinks & keyword research", group: "Analytics & SEO" },
  { name: "Google Ads", icon: "googleAds", use: "Search campaign management", group: "Advertising" },
  { name: "Meta Ads Manager", icon: "meta", use: "Facebook & Instagram ads", group: "Advertising" },
  { name: "WordPress", icon: "wordpress", use: "Website management & SEO", group: "Content & Creative" },
  { name: "Canva", mark: "Ca", use: "Posters & social creatives", group: "Content & Creative" },
  { name: "CapCut", mark: "Cc", use: "Short-form video editing", group: "Content & Creative" },
  { name: "Mailchimp", icon: "mailchimp", use: "Email campaigns", group: "Marketing Automation" },
  { name: "WhatChimp", mark: "Wc", use: "WhatsApp marketing", group: "Marketing Automation" },
  { name: "ChatGPT", mark: "GPT", use: "Content planning & ideation", group: "AI & Build" },
  { name: "Claude", icon: "claude", use: "Research & drafting workflows", group: "AI & Build" },
  { name: "Gemini", icon: "gemini", use: "Content & workflow support", group: "AI & Build" },
  { name: "HTML / CSS", icon: "html", use: "On-page edits & landing pages", group: "AI & Build" },
  { name: "Python", icon: "python", use: "Automation & data tasks", group: "AI & Build" },
];

export const toolGroups = [
  "Analytics & SEO",
  "Advertising",
  "Content & Creative",
  "Marketing Automation",
  "AI & Build",
] as const;

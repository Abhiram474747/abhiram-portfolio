/**
 * WEBSITE SHOWCASE — "Digital Experiences I've Worked On"
 *
 * HOW TO ADD A WEBSITE
 *  1. Save a screenshot in /public/projects/ (e.g. /public/projects/my-site.png).
 *     A tall full-page screenshot works best: on hover the card slowly scrolls through it.
 *  2. Add an object to the `projects` array below (copy an existing one).
 *  3. Set `placeholder` to false (or just delete the property).
 *
 * Placeholders are hidden automatically as soon as at least one real project exists.
 * Delete the three placeholder objects whenever you like.
 *
 * LIVE PREVIEW
 *  The project modal offers a "Live preview" tab. Before loading the site in an iframe the server
 *  checks whether the site allows embedding (X-Frame-Options / CSP frame-ancestors). If it does
 *  not, visitors see your screenshot instead. Set `livePreview: false` to turn the tab off.
 */
export type WebsiteProject = {
  /** Unique, URL-safe id. */
  slug: string;
  name: string;
  /** e.g. "SEO & Content", "WordPress Build", "Landing Page" */
  category: string;
  /** One or two sentences shown on the card. */
  description: string;
  /** Live website URL. Leave out until you have one. */
  url?: string;
  /** Path under /public, e.g. "/projects/my-site.png" */
  image?: string;
  imageAlt?: string;
  year?: string;
  /** Your role on the project, e.g. "SEO & Content Lead" */
  role?: string;
  /** Longer description shown in the project modal. */
  overview: string;
  /** What you personally did. */
  contributions: string[];
  /** Tools used on this project. */
  tools?: string[];
  /** Extra links (case study, Google Search Console report, etc.). */
  links?: { label: string; url: string }[];
  /** Set to false to hide the live-preview tab for this project. */
  livePreview?: boolean;
  /** Marks a slot waiting for your real content. */
  placeholder?: boolean;
};

export const projects: WebsiteProject[] = [
  {
    slug: "website-project-01",
    name: "Website Project 01",
    category: "Add category (e.g. SEO & Content)",
    description:
      "Add your own website name, screenshot, URL and a short description of what you did here.",
    overview:
      "Replace this text with a short overview of the website: what the business does, who it serves, and what the goal of the work was.",
    contributions: [
      "Describe your first key contribution (e.g. on-page SEO, content, technical fixes).",
      "Describe your second key contribution.",
      "Describe your third key contribution.",
    ],
    tools: [],
    placeholder: true,
  },
  {
    slug: "website-project-02",
    name: "Website Project 02",
    category: "Add category (e.g. WordPress Build)",
    description:
      "Add your own website name, screenshot, URL and a short description of what you did here.",
    overview:
      "Replace this text with a short overview of the website: what the business does, who it serves, and what the goal of the work was.",
    contributions: [
      "Describe your first key contribution.",
      "Describe your second key contribution.",
      "Describe your third key contribution.",
    ],
    tools: [],
    placeholder: true,
  },
  {
    slug: "website-project-03",
    name: "Website Project 03",
    category: "Add category (e.g. Landing Page)",
    description:
      "Add your own website name, screenshot, URL and a short description of what you did here.",
    overview:
      "Replace this text with a short overview of the website: what the business does, who it serves, and what the goal of the work was.",
    contributions: [
      "Describe your first key contribution.",
      "Describe your second key contribution.",
      "Describe your third key contribution.",
    ],
    tools: [],
    placeholder: true,
  },
];

/** Projects actually shown on the site (placeholders disappear once a real project exists). */
export function getVisibleProjects(): WebsiteProject[] {
  const real = projects.filter((p) => !p.placeholder);
  return real.length > 0 ? real : projects;
}

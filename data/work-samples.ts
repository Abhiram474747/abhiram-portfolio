/**
 * MARKETING WORK SAMPLES — creative gallery
 *
 * HOW TO ADD / REPLACE / REMOVE A SAMPLE
 *  - Add:     drop the image into /public/work/ and add one object to `workSamples` below.
 *  - Replace: change the `image` path (or overwrite the file in /public/work/).
 *  - Remove:  delete its object (and the image file if you like).
 *
 * Placeholders (`placeholder: true`) are hidden automatically once at least one real sample exists.
 *
 * `ratio` is width / height of the image (e.g. 4/5 portrait poster = 0.8, 16/9 video = 1.78).
 * Getting it roughly right keeps the masonry layout tidy and avoids layout shift.
 *
 * For video edits add `video: "/work/reel.mp4"` (plays in the lightbox) and use `image` as the poster.
 */
export const workCategories = [
  "SEO Projects",
  "Google Ads",
  "Meta Ads",
  "Social Media Creatives",
  "Marketing Posters",
  "Video Editing",
  "Landing Pages",
  "Content Strategy",
] as const;

export type WorkCategory = (typeof workCategories)[number];

export type WorkSample = {
  id: string;
  title: string;
  category: WorkCategory;
  description: string;
  /** Path under /public, e.g. "/work/poster-01.jpg" */
  image?: string;
  imageAlt?: string;
  /** width / height. Defaults to 4/3. */
  ratio?: number;
  /** Optional mp4 in /public/work (or a direct video URL). */
  video?: string;
  /** Optional external link (live page, report, post...). */
  link?: { url: string; label?: string };
  placeholder?: boolean;
};

export const workSamples: WorkSample[] = [
  {
    id: "placeholder-seo",
    title: "SEO project sample",
    category: "SEO Projects",
    description: "Add an audit, ranking report or on-page optimization example here.",
    ratio: 1.25,
    placeholder: true,
  },
  {
    id: "placeholder-google-ads",
    title: "Google Ads sample",
    category: "Google Ads",
    description: "Add a campaign structure, ad copy or account screenshot here.",
    ratio: 0.9,
    placeholder: true,
  },
  {
    id: "placeholder-meta-ads",
    title: "Meta Ads sample",
    category: "Meta Ads",
    description: "Add an ad creative or campaign set-up example here.",
    ratio: 1,
    placeholder: true,
  },
  {
    id: "placeholder-social",
    title: "Social media creative",
    category: "Social Media Creatives",
    description: "Add an Instagram or Facebook post design here.",
    ratio: 0.8,
    placeholder: true,
  },
  {
    id: "placeholder-poster",
    title: "Marketing poster",
    category: "Marketing Posters",
    description: "Add a Canva poster or promotional design here.",
    ratio: 0.72,
    placeholder: true,
  },
  {
    id: "placeholder-video",
    title: "Video edit",
    category: "Video Editing",
    description: "Add a reel or campaign video (poster image + mp4) here.",
    ratio: 1.6,
    placeholder: true,
  },
  {
    id: "placeholder-landing",
    title: "Landing page",
    category: "Landing Pages",
    description: "Add a landing page screenshot or link here.",
    ratio: 0.85,
    placeholder: true,
  },
  {
    id: "placeholder-content",
    title: "Content strategy",
    category: "Content Strategy",
    description: "Add a content calendar or topic cluster map here.",
    ratio: 1.3,
    placeholder: true,
  },
];

export function getVisibleSamples(): WorkSample[] {
  const real = workSamples.filter((s) => !s.placeholder);
  return real.length > 0 ? real : workSamples;
}

# Abhiram K — Digital Marketing Portfolio

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide icons.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Everything you edit lives in `/data`

| What | File |
| --- | --- |
| Name, contact details, resume path, hero + About copy, journey timeline | `data/profile.ts` |
| Expertise categories, skills and tool badges | `data/skills.ts` |
| Work experience, certifications, education | `data/experience.ts` |
| **Website showcase** ("Digital Experiences I've Worked On") | `data/projects.ts` |
| **Creative work gallery** | `data/work-samples.ts` |
| Marketing case studies | `data/case-studies.ts` |

### Add a website to the showcase
1. Save a screenshot in `public/projects/` — a tall **full-page** screenshot is best (on hover the card slowly scrolls through it).
2. In `data/projects.ts`, copy a project object, set `name`, `category`, `description`, `url`, `image: "/projects/your-file.png"`, `overview`, `contributions`, `tools`, and remove `placeholder: true`.
3. Done. The card, modal, prev/next navigation and "View Website" button all pick it up.

The three placeholder projects disappear automatically as soon as one real project exists.

**Live preview:** the modal's *Live preview* tab asks `/api/embed-check` whether the site allows iframes (`X-Frame-Options` / CSP `frame-ancestors`). If it blocks embedding, visitors see a clear message and an "Open website" button instead. The endpoint only ever fetches URLs listed in `data/projects.ts`. Set `livePreview: false` on a project to hide the tab.

### Add / replace / remove a work sample
1. Put the image in `public/work/`.
2. Add one object to `workSamples` in `data/work-samples.ts` (`title`, `category`, `description`, `image`, `ratio` = width ÷ height).
3. Replace = change the `image` path. Remove = delete the object.

Optional per sample: `link: { url, label }` for an external link, `video: "/work/reel.mp4"` for a playable video edit (use `image` as the poster).
Placeholders disappear automatically once one real sample exists. Categories are defined once, in `workCategories`.

### Case-study results
`results.metrics` is empty on purpose — the section shows a "results will be added" note rather than invented numbers. Add real figures when you have them:

```ts
results: {
  summary: "What changed and how it was measured.",
  metrics: [{ label: "Organic clicks", value: "…", note: "Source & period" }],
}
```

### Resume
Replace `public/Abhiram_K_Resume.pdf` (same filename) to update the **Download Resume** button.

## Contact form (needs one-time setup)

The form posts to `/api/contact`, which **only reports success when an email provider accepted the message**. Until a provider is configured it returns an error and the form tells the visitor so (with an email fallback) — it never fakes a success.

1. Copy `.env.example` to `.env.local`.
2. Set **one** of:
   - `RESEND_API_KEY` (recommended — https://resend.com). Use `RESEND_FROM` with a verified domain in production.
   - `WEB3FORMS_ACCESS_KEY` (https://web3forms.com — check their plan terms for server-side use).
3. Set `NEXT_PUBLIC_SITE_URL` to your live domain (canonical URLs, Open Graph, sitemap).

Built-in protections: server-side validation, honeypot field, simple per-IP rate limit (in-memory; use a shared store if you scale to many instances).

## Design system

Palette tokens are defined in `app/globals.css` and available as Tailwind colours:
`deep #051F20` · `dark #0B2B26` · `forest #163832` · `emerald #235347` · `sage #8EB69B` · `mint #DAF1DE`
(e.g. `bg-deep`, `text-sage`, `border-emerald/30`). Typeface: Plus Jakarta Sans.

## Structure

```
app/            layout (fonts, metadata, JSON-LD), page, API routes, OG image, icon, sitemap, robots
components/
  layout/       Navbar, Footer
  sections/     Hero, About, Expertise, Projects (+ProjectModal), WorkSamples (+Lightbox), Experience, CaseStudies, Credentials, Contact
  ui/           Button, Section, Reveal, Modal (focus-trapped dialog), BrowserFrame, ToolIcon, Icon
data/           all editable content (see above)
scripts/        generate-tool-icons.mjs — regenerates data/tool-icons.ts from simple-icons
```

Notes
- Ahrefs, Canva, CapCut, ChatGPT and WhatChimp have no glyph in the icon set, so they use monogram badges (`mark` in `data/skills.ts`). Brand names/logos belong to their owners.
- This project uses Next.js **Cache Components**: avoid `new Date()` / `Math.random()` in server components (they fail prerender).

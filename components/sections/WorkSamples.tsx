"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Expand, ExternalLink, ImagePlus, Play } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { getVisibleSamples, workCategories, type WorkCategory, type WorkSample } from "@/data/work-samples";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "./Lightbox";

const categoryTint: Record<WorkCategory, string> = {
  "SEO Projects": "from-emerald/80 to-dark",
  "Google Ads": "from-forest to-deep",
  "Meta Ads": "from-dark to-emerald/70",
  "Social Media Creatives": "from-emerald/60 to-forest",
  "Marketing Posters": "from-forest to-emerald/60",
  "Video Editing": "from-deep to-forest",
  "Landing Pages": "from-emerald/70 to-deep",
  "Content Strategy": "from-dark to-forest",
};

function PlaceholderTile({ sample }: { sample: WorkSample }) {
  return (
    <div
      className={`relative flex size-full flex-col items-center justify-center gap-3 overflow-hidden rounded-lg border border-dashed border-sage/40 bg-gradient-to-br ${categoryTint[sample.category]} p-6 text-center`}
      style={{ aspectRatio: sample.ratio ?? 4 / 3 }}
    >
      <div aria-hidden="true" className="grid-lines absolute inset-0 opacity-40" />
      <span className="relative grid size-12 place-items-center rounded-full border border-sage/40 bg-deep/60 text-sage">
        <ImagePlus className="size-5" aria-hidden="true" />
      </span>
      <div className="relative">
        <p className="eyebrow text-sage">{sample.category}</p>
        <p className="mt-2 font-bold text-mint">{sample.title}</p>
        <p className="mx-auto mt-1.5 max-w-[18rem] text-xs leading-relaxed text-mint/60">{sample.description}</p>
      </div>
      <span className="relative rounded-full bg-deep/70 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-sage">
        Placeholder slot
      </span>
    </div>
  );
}

function SampleCard({ sample, onOpen }: { sample: WorkSample; onOpen: () => void }) {
  if (sample.placeholder || !sample.image) {
    return <PlaceholderTile sample={sample} />;
  }
  return (
    <figure className="group relative overflow-hidden rounded-lg border border-sage/20 bg-forest">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View full image: ${sample.title}`}
        className="relative block w-full text-left"
        style={{ aspectRatio: sample.ratio ?? 4 / 3 }}
      >
        <Image
          src={sample.image}
          alt={sample.imageAlt ?? sample.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.06]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-deep/95 via-deep/40 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
        />
        <span className="absolute inset-x-0 bottom-0 translate-y-0 p-5 transition-transform duration-500 ease-out-expo md:translate-y-3 md:group-hover:translate-y-0">
          <span className="eyebrow block text-[0.65rem] text-sage">{sample.category}</span>
          <span className="mt-1 block text-lg font-bold leading-tight text-mint">{sample.title}</span>
          <span className="mt-1.5 line-clamp-2 block text-sm leading-snug text-mint/75 md:opacity-0 md:transition-opacity md:duration-500 md:group-hover:opacity-100">
            {sample.description}
          </span>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-mint">
            <Expand className="size-3.5" aria-hidden="true" /> View full image
          </span>
        </span>
        {sample.video && (
          <span aria-hidden="true" className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-mint text-deep">
            <Play className="ml-0.5 size-4" fill="currentColor" />
          </span>
        )}
      </button>
      {sample.link && (
        <a
          href={sample.link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${sample.link.label ?? "Open project"}: ${sample.title} (opens in a new tab)`}
          className="absolute right-3 top-3 z-10 inline-flex size-10 items-center justify-center rounded-full border border-sage/40 bg-deep/80 text-mint backdrop-blur transition hover:bg-mint hover:text-deep"
        >
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      )}
    </figure>
  );
}

export function WorkSamples() {
  const all = useMemo(() => getVisibleSamples(), []);
  const [filter, setFilter] = useState<WorkCategory | "All">("All");
  const [open, setOpen] = useState<number | null>(null);

  const filtered = useMemo(() => (filter === "All" ? all : all.filter((s) => s.category === filter)), [all, filter]);
  // The lightbox only cycles through real, viewable items in the current filter
  const viewable = useMemo(() => filtered.filter((s) => !s.placeholder && s.image), [filtered]);

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    all.forEach((s) => m.set(s.category, (m.get(s.category) ?? 0) + 1));
    return m;
  }, [all]);

  return (
    <Section id="work" tone="mint" labelledBy="work-heading">
      <div aria-hidden="true" className="grid-lines-light absolute inset-0 -z-10 [mask-image:linear-gradient(to_top,black,transparent_75%)]" />
      <div aria-hidden="true" className="absolute -left-32 top-24 -z-10 size-[28rem] rounded-full bg-sage/25 blur-3xl" />

      <Container>
        <SectionHeading
          id="work-heading"
          index="04"
          eyebrow="Creative showcase"
          tone="light"
          title="My Work & Creative Showcase"
          description="A growing gallery of real marketing work: campaigns, creatives, pages and edits. Filter by discipline and open any piece full-size."
        />

        <Reveal delay={0.1}>
          <div
            role="group"
            aria-label="Filter work samples by category"
            className="thin-scroll -mx-5 mt-12 flex gap-2.5 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {(["All", ...workCategories] as const).map((c) => {
              const count = c === "All" ? all.length : (counts.get(c) ?? 0);
              const selected = filter === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(c)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                    selected
                      ? "border-deep bg-deep text-mint"
                      : "border-emerald/30 text-forest hover:border-deep hover:bg-deep/5"
                  }`}
                >
                  {c}
                  <span
                    className={`rounded-full px-1.5 text-[0.65rem] font-bold leading-5 ${
                      selected ? "bg-sage text-deep" : "bg-emerald/15 text-emerald"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <p className="sr-only" role="status" aria-live="polite">
          Showing {filtered.length} {filtered.length === 1 ? "sample" : "samples"}
        </p>

        <AnimatePresence mode="wait">
          <motion.ul
            key={filter}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3"
          >
            {filtered.length === 0 && (
              <li className="rounded-lg border border-dashed border-emerald/40 p-10 text-center text-forest/70 [column-span:all]">
                No samples in this category yet.
              </li>
            )}
            {filtered.map((s) => (
              <li key={s.id} className="mb-5 break-inside-avoid">
                <SampleCard
                  sample={s}
                  onOpen={() => setOpen(viewable.findIndex((v) => v.id === s.id))}
                />
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </Container>

      <Lightbox samples={viewable} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </Section>
  );
}

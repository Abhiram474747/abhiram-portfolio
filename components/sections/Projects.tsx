"use client";

import { ArrowRight, ArrowUpRight, Link2Off } from "lucide-react";
import { useState } from "react";
import { getVisibleProjects, type WebsiteProject } from "@/data/projects";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectModal } from "./ProjectModal";

/** Asymmetric 12-col rhythm: wide, narrow, narrow, wide... */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

function hostname(url?: string) {
  if (!url) return undefined;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

function ProjectCard({
  project,
  index,
  featured,
  onOpen,
}: {
  project: WebsiteProject;
  index: number;
  /** A lone last project spans the full width with image and text side by side. */
  featured: boolean;
  onOpen: () => void;
}) {
  const host = hostname(project.url);
  return (
    <Reveal delay={(index % 2) * 0.1} className={featured ? "lg:col-span-12" : spans[index % spans.length]}>
      <article
        className={`group/card flex h-full flex-col ${
          featured ? "lg:grid lg:grid-cols-[1.45fr_1fr] lg:items-center lg:gap-14" : ""
        }`}
      >
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Open ${project.name} project details`}
          className="relative block w-full text-left outline-offset-4 transition-transform duration-500 ease-out-expo hover:-translate-y-1.5"
        >
          <BrowserFrame
            image={project.image}
            alt={project.imageAlt ?? `Screenshot of ${project.name}`}
            address={host ?? "yourwebsite.com"}
            aspect={featured || index % spans.length === 0 || index % spans.length === 3 ? "aspect-[16/10]" : "aspect-[4/3]"}
            scrollOnHover
            priority={index === 0}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="transition-shadow duration-500 group-hover/card:shadow-[0_50px_90px_-30px_rgb(142_182_155/0.35)] group-hover/card:border-sage/60"
          />
          {project.placeholder && (
            <span className="absolute right-3 top-14 rounded-full border border-sage/40 bg-deep/80 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-sage backdrop-blur">
              Placeholder
            </span>
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-deep/90 to-transparent pb-5 pt-16 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2 text-xs font-bold text-deep">
              View case details <ArrowRight className="size-3.5" />
            </span>
          </span>
        </button>

        <div className={`mt-6 flex flex-1 flex-col ${featured ? "lg:mt-0" : ""}`}>
          <div className="flex items-center gap-3">
            <span className="eyebrow text-sage">{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-8 bg-sage/40" />
            <p className="eyebrow truncate text-mint/60">{project.category}</p>
          </div>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-mint sm:text-[1.7rem]">{project.name}</h3>
          <p className="mt-2.5 max-w-xl text-[0.97rem] leading-relaxed text-mint/65">{project.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/v inline-flex h-10 items-center gap-2 rounded-full bg-mint px-5 text-sm font-bold text-deep transition hover:bg-sage"
              >
                View Website
                <ArrowUpRight className="size-4 transition-transform group-hover/v:-translate-y-0.5 group-hover/v:translate-x-0.5" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <span
                title="Add a url in data/projects.ts to enable this button"
                className="inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-sage/30 px-5 text-sm font-semibold text-mint/40"
              >
                <Link2Off className="size-4" aria-hidden="true" /> View Website
              </span>
            )}
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-sage/40 px-5 text-sm font-semibold text-mint transition hover:border-sage hover:bg-sage/10"
            >
              Explore Project <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const list = getVisibleProjects();
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <Section id="projects" tone="forest" labelledBy="projects-heading">
      <div aria-hidden="true" className="absolute right-0 top-0 -z-10 h-full w-1/2 bg-[radial-gradient(60%_50%_at_100%_20%,rgb(35_83_71/0.55),transparent)]" />
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-25" />

      <Container>
        <SectionHeading
          id="projects-heading"
          index="03"
          eyebrow="Featured projects"
          title="Digital Experiences I've Worked On"
          description="Websites I've built, optimized or contributed to. Open any project for the overview, my contributions and a live preview."
        />

        <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-20 lg:grid-cols-12">
          {list.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i}
              featured={i === list.length - 1 && i % 2 === 0 && list.length > 1}
              onOpen={() => setSelected(i)}
            />
          ))}
        </div>
      </Container>

      <ProjectModal
        projects={list}
        index={selected}
        onClose={() => setSelected(null)}
        onNavigate={setSelected}
      />
    </Section>
  );
}

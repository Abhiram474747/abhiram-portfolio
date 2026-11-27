"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Image as ImageIcon, Loader2, MonitorPlay } from "lucide-react";
import { useState } from "react";
import type { WebsiteProject } from "@/data/projects";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Modal } from "@/components/ui/Modal";

type Props = {
  projects: WebsiteProject[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
};

type LiveState = "idle" | "checking" | "ok" | "blocked";

function host(url?: string) {
  try {
    return url ? new URL(url).hostname.replace(/^www\./, "") : undefined;
  } catch {
    return undefined;
  }
}

export function ProjectModal({ projects, index, onClose, onNavigate }: Props) {
  const open = index !== null;
  // Keep the last project rendered while the exit animation plays
  const [last, setLast] = useState<WebsiteProject | null>(null);
  const project = index !== null ? projects[index] : last;

  if (index !== null && projects[index] && projects[index] !== last) setLast(projects[index]);

  // The detail view remounts per project, so keep keyboard focus inside the dialog when navigating.
  const navigate = (i: number) => {
    onNavigate(i);
    requestAnimationFrame(() => document.querySelector<HTMLElement>('[role="dialog"]')?.focus());
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy="project-modal-title" closeLabel="Close project details">
      {project && (
        <ProjectDetail
          key={project.slug}
          project={project}
          position={index !== null ? { current: index, total: projects.length } : undefined}
          onPrev={index !== null && index > 0 ? () => navigate(index - 1) : undefined}
          onNext={index !== null && index < projects.length - 1 ? () => navigate(index + 1) : undefined}
        />
      )}
    </Modal>
  );
}

function ProjectDetail({
  project,
  position,
  onPrev,
  onNext,
}: {
  project: WebsiteProject;
  position?: { current: number; total: number };
  onPrev?: () => void;
  onNext?: () => void;
}) {
  const [mode, setMode] = useState<"shot" | "live">("shot");
  const [live, setLive] = useState<LiveState>("idle");
  const canLive = Boolean(project.url) && project.livePreview !== false;

  async function showLive() {
    setMode("live");
    if (live !== "idle") return;
    setLive("checking");
    try {
      const res = await fetch(`/api/embed-check?slug=${encodeURIComponent(project.slug)}`);
      const data = (await res.json()) as { embeddable?: boolean };
      setLive(data.embeddable ? "ok" : "blocked");
    } catch {
      setLive("blocked");
    }
  }

  const address = host(project.url) ?? "yourwebsite.com";

  return (
    <div className="grid gap-0 lg:grid-cols-[1.55fr_1fr]">
      {/* Preview */}
      <div className="border-b border-sage/15 p-4 pt-16 sm:p-6 sm:pt-16 lg:border-b-0 lg:border-r lg:p-8 lg:pt-8">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div role="group" aria-label="Preview type" className="inline-flex rounded-full border border-sage/25 bg-deep/60 p-1">
            <button
              type="button"
              aria-pressed={mode === "shot"}
              onClick={() => setMode("shot")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                mode === "shot" ? "bg-mint text-deep" : "text-mint/70 hover:text-mint"
              }`}
            >
              <ImageIcon className="size-3.5" aria-hidden="true" /> Screenshot
            </button>
            <button
              type="button"
              aria-pressed={mode === "live"}
              disabled={!canLive}
              onClick={showLive}
              title={canLive ? "Try loading the live website" : "Add a url to enable the live preview"}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                mode === "live" ? "bg-mint text-deep" : "text-mint/70 hover:text-mint"
              }`}
            >
              <MonitorPlay className="size-3.5" aria-hidden="true" /> Live preview
            </button>
          </div>
          {position && (
            <p className="font-mono text-xs text-sage" aria-label={`Project ${position.current + 1} of ${position.total}`}>
              {String(position.current + 1).padStart(2, "0")} / {String(position.total).padStart(2, "0")}
            </p>
          )}
        </div>

        <BrowserFrame
          image={mode === "shot" ? project.image : undefined}
          alt={project.imageAlt ?? `Screenshot of ${project.name}`}
          address={address}
          aspect="aspect-[16/11]"
          sizes="(min-width: 1024px) 60vw, 100vw"
        >
          {mode === "live" ? (
            live === "ok" && project.url ? (
              <iframe
                src={project.url}
                title={`Live preview of ${project.name}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                className="absolute inset-0 size-full bg-white"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-deep p-6 text-center">
                {live === "checking" || live === "idle" ? (
                  <p className="flex items-center gap-3 text-sm text-mint/70">
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Checking if the site allows embedding…
                  </p>
                ) : (
                  <div className="max-w-sm">
                    <p className="font-semibold text-mint">This website can&rsquo;t be embedded here.</p>
                    <p className="mt-2 text-sm text-mint/60">
                      Many sites block previews for security. Open it in a new tab to see it live.
                    </p>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-mint px-5 text-sm font-bold text-deep"
                      >
                        Open website <ExternalLink className="size-4" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setMode("shot")}
                      className="mt-3 block w-full text-xs font-semibold text-sage underline-offset-4 hover:underline"
                    >
                      Back to screenshot
                    </button>
                  </div>
                )}
              </div>
            )
          ) : undefined}
        </BrowserFrame>
        {project.placeholder && (
          <p className="mt-3 text-xs text-sage">
            Placeholder project — edit <code className="font-mono">data/projects.ts</code> to add your own screenshot, URL and details.
          </p>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col p-6 sm:p-8 lg:pt-14">
        <p className="eyebrow text-sage">{project.category}</p>
        <h3 id="project-modal-title" className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-mint">
          {project.name}
        </h3>
        {(project.year || project.role) && (
          <p className="mt-2 text-sm text-mint/55">{[project.role, project.year].filter(Boolean).join(" · ")}</p>
        )}

        <h4 className="eyebrow mt-8 text-mint/50">Overview</h4>
        <p className="mt-2 leading-relaxed text-mint/80">{project.overview}</p>

        <h4 className="eyebrow mt-8 text-mint/50">Key contributions</h4>
        <ul className="mt-3 space-y-2.5">
          {project.contributions.map((c, i) => (
            <li key={i} className="flex gap-3 text-[0.95rem] leading-snug text-mint/80">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-sage" />
              {c}
            </li>
          ))}
        </ul>

        {project.tools && project.tools.length > 0 && (
          <>
            <h4 className="eyebrow mt-8 text-mint/50">Tools</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tools.map((t) => (
                <li key={t} className="rounded-full border border-sage/30 px-3 py-1 text-xs font-medium text-mint/80">
                  {t}
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-mint px-6 text-sm font-bold text-deep transition hover:bg-sage"
            >
              Visit Website <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {project.links?.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-sage/40 px-5 text-sm font-semibold text-mint transition hover:border-sage hover:bg-sage/10"
            >
              {l.label} <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>

        {(onPrev || onNext) && (
          <div className="mt-10 flex items-center justify-between gap-3 border-t border-sage/15 pt-6">
            <button
              type="button"
              disabled={!onPrev}
              onClick={onPrev}
              className="inline-flex items-center gap-2 text-sm font-semibold text-mint/80 transition hover:text-mint disabled:opacity-30"
            >
              <ArrowLeft className="size-4" aria-hidden="true" /> Previous
            </button>
            <button
              type="button"
              disabled={!onNext}
              onClick={onNext}
              className="inline-flex items-center gap-2 text-sm font-semibold text-mint/80 transition hover:text-mint disabled:opacity-30"
            >
              Next <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Hourglass } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { caseStudies, type CaseStudy } from "@/data/case-studies";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

function Block({ title, children, n }: { title: string; children: React.ReactNode; n: string }) {
  return (
    <div className="border-t border-emerald/25 pt-6">
      <h4 className="flex items-baseline gap-3">
        <span className="font-mono text-xs text-emerald">{n}</span>
        <span className="text-lg font-extrabold tracking-tight text-deep">{title}</span>
      </h4>
      <div className="mt-3 text-[0.97rem] leading-relaxed text-forest/85">{children}</div>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((s) => (
        <li key={s} className="flex gap-3">
          <ArrowRight className="mt-1 size-4 shrink-0 text-emerald" aria-hidden="true" />
          {s}
        </li>
      ))}
    </ul>
  );
}

/** Reusable case-study layout: Overview · Objective · Strategy · Execution · Tools · Results. */
function CaseStudyView({ study }: { study: CaseStudy }) {
  const hasResults = study.results.metrics.length > 0 || Boolean(study.results.summary);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-deep px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-sage">
          {study.type}
        </span>
      </div>
      <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-deep sm:text-4xl">{study.title}</h3>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-forest/85">{study.overview}</p>

      <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
        <Block title="Objective" n="01">
          <p>{study.objective}</p>
        </Block>
        <Block title="Tools used" n="02">
          <ul className="flex flex-wrap gap-2">
            {study.tools.map((t) => (
              <li key={t} className="rounded-full border border-emerald/40 bg-mint px-3 py-1 text-sm font-semibold text-forest">
                {t}
              </li>
            ))}
          </ul>
        </Block>
        <Block title="Strategy" n="03">
          <List items={study.strategy} />
        </Block>
        <Block title="Execution" n="04">
          <List items={study.execution} />
        </Block>
      </div>

      <div className="mt-10 rounded-lg bg-deep p-6 text-mint sm:p-8">
        <h4 className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-sage">05</span>
          <span className="text-lg font-extrabold tracking-tight">Results</span>
        </h4>
        {hasResults ? (
          <div className="mt-5">
            {study.results.summary && <p className="max-w-2xl leading-relaxed text-mint/80">{study.results.summary}</p>}
            {study.results.metrics.length > 0 && (
              <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                {study.results.metrics.map((m) => (
                  <div key={m.label} className="rounded-md border border-sage/25 bg-forest/60 p-4">
                    <dt className="text-xs uppercase tracking-wider text-sage">{m.label}</dt>
                    <dd className="mt-1 text-3xl font-extrabold text-mint">{m.value}</dd>
                    {m.note && <p className="mt-1 text-xs text-mint/55">{m.note}</p>}
                  </div>
                ))}
              </dl>
            )}
          </div>
        ) : (
          <div className="mt-4 flex items-start gap-3 rounded-md border border-dashed border-sage/40 p-4 text-sm leading-relaxed text-mint/70">
            <Hourglass className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
            <p>
              Results will be added here once verified data is available. Edit{" "}
              <code className="font-mono text-sage">data/case-studies.ts</code> to add real metrics.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function CaseStudies() {
  const [activeId, setActiveId] = useState(caseStudies[0].id);
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = caseStudies.find((c) => c.id === activeId) ?? caseStudies[0];

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = caseStudies.length;
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setActiveId(caseStudies[next].id);
    refs.current[next]?.focus();
  };

  return (
    <Section id="case-studies" nav="experience" tone="mint" labelledBy="cases-heading">
      <div aria-hidden="true" className="grid-lines-light absolute inset-0 -z-10 [mask-image:radial-gradient(70%_60%_at_80%_0%,black,transparent)]" />
      <Container>
        <SectionHeading
          id="cases-heading"
          index="06"
          eyebrow="Marketing projects & case studies"
          tone="light"
          title="How I approach a problem"
          description="Practical projects that show my process, from research to execution. Results stay blank until there is real data to show: no invented numbers."
        />

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
          <Reveal>
            <div
              role="tablist"
              aria-label="Case studies"
              aria-orientation="vertical"
              className="thin-scroll flex gap-3 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:flex-col lg:overflow-visible"
            >
              {caseStudies.map((c, i) => {
                const sel = c.id === activeId;
                return (
                  <button
                    key={c.id}
                    ref={(el) => {
                      refs.current[i] = el;
                    }}
                    role="tab"
                    id={`${uid}-t-${c.id}`}
                    aria-selected={sel}
                    aria-controls={`${uid}-p`}
                    tabIndex={sel ? 0 : -1}
                    onClick={() => setActiveId(c.id)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={`group relative flex min-w-[16rem] shrink-0 items-center gap-4 rounded-lg border p-4 text-left transition-all duration-300 lg:min-w-0 ${
                      sel
                        ? "border-deep bg-deep text-mint shadow-[0_24px_50px_-25px_rgb(5_31_32/0.8)]"
                        : "border-emerald/25 text-forest hover:border-deep/60 hover:bg-white/40"
                    }`}
                  >
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-md transition-colors ${
                        sel ? "bg-sage text-deep" : "bg-deep text-sage"
                      }`}
                    >
                      <Icon name={c.icon} className="size-5" />
                    </span>
                    <span>
                      <span className={`eyebrow block text-[0.62rem] ${sel ? "text-sage" : "text-emerald"}`}>
                        Case {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="block font-bold leading-tight">{c.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t-${active.id}`} tabIndex={0} className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <CaseStudyView study={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Section>
  );
}

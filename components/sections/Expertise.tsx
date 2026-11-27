"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { skillCategories, tools, toolGroups } from "@/data/skills";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ToolIcon } from "@/components/ui/ToolIcon";

export function Expertise() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const [toolGroup, setToolGroup] = useState<string>("All");
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = skillCategories.find((c) => c.id === activeId) ?? skillCategories[0];

  // Roving-tabindex keyboard support for the category tabs
  const onTabKey = (e: KeyboardEvent, index: number) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const n = skillCategories.length;
    let next = index;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (index + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (index - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    setActiveId(skillCategories[next].id);
    tabRefs.current[next]?.focus();
  };

  const visibleTools = toolGroup === "All" ? tools : tools.filter((t) => t.group === toolGroup);

  return (
    <Section id="expertise" tone="dark" labelledBy="expertise-heading">
      <div aria-hidden="true" className="absolute -left-32 top-1/3 -z-10 size-[30rem] rounded-full bg-emerald/25 blur-[120px]" />
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(80%_60%_at_50%_0%,black,transparent)]" />

      <Container>
        <SectionHeading
          id="expertise-heading"
          index="02"
          eyebrow="My expertise"
          title={
            <>
              A full-funnel toolkit, <span className="text-sage">not a single trick.</span>
            </>
          }
          description="Search, paid media, content and automation work best when they are planned together. These are the areas I work in day to day."
        />

        <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-8">
          {/* Category selector */}
          <Reveal>
            <div role="tablist" aria-label="Expertise categories" aria-orientation="vertical" className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0 thin-scroll">
              {skillCategories.map((c, i) => {
                const selected = c.id === activeId;
                return (
                  <button
                    key={c.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`${uid}-tab-${c.id}`}
                    aria-selected={selected}
                    aria-controls={`${uid}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(c.id)}
                    onKeyDown={(e) => onTabKey(e, i)}
                    className={`group relative flex min-w-[15.5rem] shrink-0 items-center gap-4 overflow-hidden rounded-lg border p-4 text-left transition-all duration-300 lg:min-w-0 ${
                      selected
                        ? "border-sage/60 bg-forest shadow-[0_20px_50px_-25px_rgb(142_182_155/0.45)]"
                        : "border-sage/15 bg-dark/60 hover:border-sage/40 hover:bg-forest/60"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="expertise-accent"
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-1 bg-sage"
                      />
                    )}
                    <span
                      className={`grid size-12 shrink-0 place-items-center rounded-md transition-colors duration-300 ${
                        selected ? "bg-sage text-deep" : "bg-deep text-sage group-hover:bg-emerald"
                      }`}
                    >
                      <Icon name={c.icon} className="size-5" />
                    </span>
                    <span>
                      <span className="eyebrow block text-[0.65rem] text-sage/80">0{i + 1}</span>
                      <span className="block font-bold leading-tight text-mint">{c.title}</span>
                      <span className="mt-0.5 block text-xs text-mint/50">{c.skills.length} disciplines</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Skill panel */}
          <div
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${active.id}`}
            tabIndex={0}
            className="glass-solid relative min-h-[26rem] overflow-hidden rounded-lg p-6 sm:p-9"
          >
            <div aria-hidden="true" className="absolute -right-20 -top-20 size-64 rounded-full bg-sage/10 blur-3xl" />
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-2xl font-extrabold tracking-tight text-mint sm:text-3xl">{active.title}</h3>
                <p className="mt-2 max-w-xl text-mint/65">{active.tagline}</p>

                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {active.skills.map((s, i) => (
                    <motion.li
                      key={s.name}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.045, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="group/skill relative overflow-hidden rounded-md border border-sage/15 bg-deep/50 p-4 transition-colors duration-300 hover:border-sage/55 hover:bg-deep"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-sage transition-transform duration-500 ease-out-expo group-hover/skill:scale-x-100"
                      />
                      <p className="flex items-center gap-2.5 font-semibold text-mint">
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-sage" />
                        {s.name}
                      </p>
                      <p className="mt-1.5 pl-4 text-sm leading-snug text-mint/55">{s.note}</p>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Tools */}
        <div className="mt-24">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-sage">Tools &amp; technologies</p>
                <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-mint sm:text-4xl">The stack behind the work</h3>
              </div>
              <div role="group" aria-label="Filter tools by type" className="flex flex-wrap gap-2">
                {["All", ...toolGroups].map((g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={toolGroup === g}
                    onClick={() => setToolGroup(g)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      toolGroup === g
                        ? "border-mint bg-mint text-deep"
                        : "border-sage/30 text-mint/70 hover:border-sage hover:text-mint"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <ul className="mt-10 grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visibleTools.map((t) => (
                <motion.li
                  key={t.name}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex items-center gap-3.5 overflow-hidden rounded-md border border-sage/15 bg-forest/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-sage/60 hover:bg-forest"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-md bg-deep text-sage transition-colors duration-300 group-hover:bg-sage group-hover:text-deep">
                    <ToolIcon name={t.name} icon={t.icon} mark={t.mark} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold leading-tight text-mint">{t.name}</span>
                    <span className="block text-xs leading-snug text-mint/50">{t.use}</span>
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </Container>
    </Section>
  );
}

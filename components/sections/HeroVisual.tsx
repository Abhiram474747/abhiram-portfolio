"use client";

import { motion } from "framer-motion";
import { BarChart3, CalendarDays, Megaphone, Search, Sparkles, Target, TrendingUp } from "lucide-react";

/**
 * Illustrative marketing-dashboard composition for the hero.
 * Deliberately contains NO numbers or claims: it is a visual metaphor, not a report.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[34rem] select-none" aria-hidden="true">
      {/* glow */}
      <div className="absolute left-1/2 top-1/2 size-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/40 blur-[90px]" />
      <div className="absolute inset-[6%] rounded-full border border-sage/10" />
      <div className="absolute inset-[18%] rounded-full border border-dashed border-sage/15" />

      {/* MAIN DASHBOARD */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="glass-solid absolute left-0 top-[12%] w-[72%] rounded-lg p-[4%]"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-md bg-sage/20 text-sage">
              <BarChart3 className="size-3.5" />
            </span>
            <span className="text-[0.7rem] font-semibold text-mint">Growth overview</span>
          </div>
        </div>

        {/* chart */}
        <div className="relative mt-[4%] aspect-[5/2]">
          <svg viewBox="0 0 300 120" className="h-full w-full overflow-visible" preserveAspectRatio="none">
            <defs>
              <linearGradient id="hv-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#8EB69B" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#8EB69B" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 50, 80, 110].map((y) => (
              <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#8EB69B" strokeOpacity="0.12" strokeDasharray="3 5" />
            ))}
            <motion.path
              d="M0 100 C 30 96, 45 82, 70 84 S 110 60, 135 64 S 180 40, 205 46 S 260 14, 300 10 L300 120 L0 120 Z"
              fill="url(#hv-fill)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 1 }}
            />
            <motion.path
              d="M0 100 C 30 96, 45 82, 70 84 S 110 60, 135 64 S 180 40, 205 46 S 260 14, 300 10"
              fill="none"
              stroke="#DAF1DE"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.7, duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.circle
              cx="300"
              cy="10"
              r="5"
              fill="#DAF1DE"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.3, type: "spring" }}
            />
          </svg>
        </div>

        {/* mini metric rows (bars, no figures) */}
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {[
            { label: "Traffic", w: "78%" },
            { label: "Leads", w: "56%" },
            { label: "Conversion", w: "66%" },
          ].map((m, i) => (
            <div key={m.label} className="rounded-md border border-sage/15 bg-deep/50 p-2">
              <p className="text-[0.55rem] uppercase tracking-widest text-mint/50">{m.label}</p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-sage/15">
                <motion.div
                  className="h-full rounded-full bg-sage"
                  initial={{ width: 0 }}
                  animate={{ width: m.w }}
                  transition={{ delay: 1.2 + i * 0.15, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2.5 font-mono text-[0.5rem] uppercase tracking-widest text-sage/70">
          Illustrative visual · not real data
        </p>
      </motion.div>

      {/* SEARCH / SEO CARD */}
      <motion.div
        initial={{ opacity: 0, x: -30, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-0 top-0 w-[35%]"
      >
        <div className="animate-float glass-solid rounded-lg p-[7%]">
          <div className="flex items-center gap-1.5 rounded-full bg-deep/70 px-2.5 py-1.5">
            <Search className="size-3 text-sage" />
            <span className="h-1.5 w-[55%] rounded-full bg-mint/30" />
          </div>
          <div className="mt-3 space-y-2.5">
            <div className="rounded-md border border-sage/40 bg-sage/10 p-2">
              <span className="block h-1.5 w-[48%] rounded-full bg-sage" />
              <span className="mt-1.5 block h-1 w-[90%] rounded-full bg-mint/25" />
              <span className="mt-1 block h-1 w-[66%] rounded-full bg-mint/25" />
            </div>
            <div className="px-2">
              <span className="block h-1.5 w-[40%] rounded-full bg-mint/25" />
              <span className="mt-1.5 block h-1 w-[80%] rounded-full bg-mint/15" />
            </div>
          </div>
          <p className="mt-2.5 flex items-center gap-1 font-mono text-[0.55rem] uppercase tracking-widest text-sage">
            <TrendingUp className="size-3" /> SEO
          </p>
        </div>
      </motion.div>

      {/* AD CARD */}
      <motion.div
        initial={{ opacity: 0, x: 30, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-0 top-[41%] w-[33%]"
      >
        <div className="animate-float-slow glass-solid rounded-lg p-[7%]">
          <div className="flex items-center justify-between">
            <span className="rounded-sm bg-mint/90 px-1.5 py-0.5 text-[0.5rem] font-bold uppercase text-deep">Ad</span>
            <Megaphone className="size-3.5 text-sage" />
          </div>
          <div className="mt-2.5 aspect-[16/9] rounded-md bg-gradient-to-br from-emerald to-forest ring-1 ring-sage/20">
            <div className="flex h-full items-center justify-center">
              <Target className="size-6 text-sage" />
            </div>
          </div>
          <span className="mt-2.5 block h-1.5 w-[75%] rounded-full bg-mint/40" />
          <span className="mt-1.5 block h-1 w-[55%] rounded-full bg-mint/20" />
          <span className="mt-3 flex h-5 w-full items-center justify-center rounded-full bg-sage text-[0.55rem] font-bold text-deep">
            Learn more
          </span>
        </div>
      </motion.div>

      {/* CONTENT CALENDAR */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-[8%] w-[46%]"
      >
        <div className="animate-float glass-solid rounded-lg p-[7%]" style={{ animationDelay: "-3s" }}>
          <p className="mb-2 flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-widest text-sage">
            <CalendarDays className="size-3" /> Content plan
          </p>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 21 }).map((_, i) => (
              <span
                key={i}
                className={`aspect-square rounded-[3px] ${
                  [2, 5, 8, 10, 14, 17].includes(i)
                    ? "bg-sage"
                    : [4, 12, 19].includes(i)
                      ? "bg-mint/70"
                      : "bg-sage/15"
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* FLOATING CHIPS */}
      <motion.span
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, type: "spring" }}
        className="absolute left-[8%] top-[-1%] grid size-11 place-items-center rounded-full border border-sage/30 bg-forest/90 text-mint shadow-lg animate-float-slow"
      >
        <Sparkles className="size-5" />
      </motion.span>
      <motion.span
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6, type: "spring" }}
        className="absolute bottom-[7%] right-[3%] rounded-full border border-sage/30 bg-mint px-3.5 py-1.5 text-[0.65rem] font-bold text-deep shadow-lg animate-float"
        style={{ animationDelay: "-2s" }}
      >
        GA4 · GSC
      </motion.span>
    </div>
  );
}

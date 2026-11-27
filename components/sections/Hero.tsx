"use client";

import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { heroCopy, profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";

const ease = [0.22, 1, 0.36, 1] as const;

const disciplines = ["SEO", "Google Ads", "Meta Ads", "Social Media", "Content Strategy", "GEO", "CRO", "Email & WhatsApp"];

export function Hero() {
  return (
    <section
      id="home"
      data-nav="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-deep pb-16 pt-32 sm:pt-36 lg:flex lg:min-h-dvh lg:items-center lg:pb-20 lg:pt-28"
    >
      {/* Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_82%_30%,rgb(35_83_71/0.75),transparent_70%),radial-gradient(45%_45%_at_5%_90%,rgb(22_56_50/0.9),transparent_70%)]" />
        <div className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_70%_at_60%_40%,black,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-deep" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:px-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-3 rounded-full border border-sage/25 bg-forest/50 py-1.5 pl-3 pr-4 backdrop-blur"
          >
            <span className="relative flex size-2.5">
              <span className="animate-pulse-ring absolute inset-0 rounded-full bg-sage" />
              <span className="relative size-2.5 rounded-full bg-sage" />
            </span>
            <span className="text-[0.8rem] font-medium text-mint/90">{profile.availability}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="eyebrow mt-9 flex items-center gap-4 text-sage"
          >
            <span aria-hidden="true" className="h-px w-12 bg-sage/60" />
            {heroCopy.greeting}
          </motion.p>

          <h1
            id="hero-heading"
            className="mt-5 text-[2.65rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-mint sm:text-6xl lg:text-[3.5rem] xl:text-[4.5rem] 2xl:text-[5rem]"
          >
            {heroCopy.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === heroCopy.headline.length - 1 ? "text-gradient animate-sheen" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.2 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
            className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-mint/70"
          >
            {heroCopy.support}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <ButtonLink href="#projects" size="lg" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
              Explore My Work
            </ButtonLink>
            <ButtonLink
              href="#contact"
              variant="outline"
              size="lg"
              icon={<MessageCircle className="size-4" aria-hidden="true" />}
            >
              Let&rsquo;s Connect
            </ButtonLink>
            <ButtonLink
              href={profile.resume}
              download="Abhiram_K_Resume.pdf"
              variant="ghost"
              size="lg"
              icon={<ArrowDownToLine className="size-4" aria-hidden="true" />}
              className="!px-4"
            >
              Download Resume
            </ButtonLink>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-10 flex items-center gap-2 text-sm text-mint/55"
          >
            <MapPin className="size-4 text-sage" aria-hidden="true" /> Based in {profile.location}
          </motion.p>
        </div>

        <div className="relative">
          <HeroVisual />
        </div>
      </div>

      {/* Discipline ticker */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 hidden overflow-hidden border-t border-sage/10 bg-deep/60 py-3.5 backdrop-blur-sm lg:block"
      >
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {[...disciplines, ...disciplines, ...disciplines, ...disciplines].map((d, i) => (
            <span key={i} className="eyebrow flex items-center gap-12 text-sage/70">
              {d}
              <span className="size-1 rounded-full bg-sage/50" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

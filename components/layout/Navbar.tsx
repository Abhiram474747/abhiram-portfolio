"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "work", label: "Work Samples" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const sections = document.querySelectorAll<HTMLElement>("section[data-nav]");
      const line = window.innerHeight * 0.35;
      let current = "home";
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top <= line) current = s.dataset.nav ?? current;
      });
      // At the very bottom of the page, always highlight the last section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = "contact";
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Mobile menu: lock scroll + Esc to close
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = useCallback(() => setOpen(false), []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter,box-shadow] duration-500 ${
        scrolled || open
          ? "border-b border-sage/15 bg-deep/90 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10"
      >
        <a href="#home" onClick={go} className="group flex items-center gap-3" aria-label={`${profile.name} — back to top`}>
          <span className="relative grid size-10 place-items-center overflow-hidden rounded-md bg-mint font-extrabold tracking-tight text-deep">
            <span className="relative z-10">{profile.initials}</span>
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-y-full bg-sage transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
            />
          </span>
          <span className="hidden flex-col leading-tight whitespace-nowrap sm:flex">
            <span className="text-[0.95rem] font-bold tracking-tight text-mint">{profile.name}</span>
            <span className="text-[0.7rem] text-sage">Digital Marketing</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id} className="relative">
                <a
                  href={`#${l.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors duration-300 xl:px-3.5 ${
                    isActive ? "text-mint" : "text-mint/60 hover:text-mint"
                  }`}
                >
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-sage xl:inset-x-3.5"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="group/cta relative inline-flex h-10 items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full bg-mint px-4 text-sm font-bold text-deep transition-transform duration-300 hover:-translate-y-0.5 sm:gap-2 sm:px-5"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-sage transition-transform duration-500 ease-out-expo group-hover/cta:scale-x-100"
            />
            <span className="relative">Let&rsquo;s Talk</span>
            <ArrowUpRight className="relative size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-sage/30 text-mint lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4.5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-sage/15 bg-deep lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col px-5 py-6 sm:px-8">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.04, duration: 0.4 }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={go}
                    aria-current={active === l.id ? "location" : undefined}
                    className={`flex items-baseline gap-4 border-b border-sage/10 py-4 text-2xl font-bold tracking-tight ${
                      active === l.id ? "text-mint" : "text-mint/60"
                    }`}
                  >
                    <span className="font-mono text-xs text-sage">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-8">
                <a
                  href="#contact"
                  onClick={go}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-mint font-bold text-deep"
                >
                  Let&rsquo;s Talk <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

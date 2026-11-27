"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { WorkSample } from "@/data/work-samples";
import { Modal } from "@/components/ui/Modal";

type Props = {
  samples: WorkSample[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
};

export function Lightbox({ samples, index, onClose, onNavigate }: Props) {
  const open = index !== null && index >= 0 && index < samples.length;
  const [direction, setDirection] = useState(1);
  // Keep content while closing
  const [lastIndex, setLastIndex] = useState(0);
  if (index !== null && index >= 0 && index !== lastIndex) setLastIndex(index);

  const current = samples[open ? (index as number) : Math.min(lastIndex, samples.length - 1)];
  const total = samples.length;

  const go = (delta: number) => {
    if (index === null || total < 2) return;
    setDirection(delta);
    onNavigate((index + delta + total) % total);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="full"
      labelledBy="lightbox-title"
      closeLabel="Close image viewer"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {current && (
        <>
          <div className="relative flex-1 overflow-hidden px-4 pb-2 pt-16 sm:px-20">
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                drag={total > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  else if (info.offset.x > 80) go(-1);
                }}
                className="absolute inset-x-4 bottom-2 top-16 sm:inset-x-20"
              >
                {current.video ? (
                  <video
                    key={current.video}
                    src={current.video}
                    poster={current.image}
                    controls
                    playsInline
                    className="size-full rounded-md bg-deep object-contain"
                  />
                ) : (
                  current.image && (
                    <Image
                      src={current.image}
                      alt={current.imageAlt ?? current.title}
                      fill
                      sizes="100vw"
                      className="pointer-events-none rounded-md object-contain"
                      priority
                    />
                  )
                )}
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-sage/30 bg-deep/70 text-mint backdrop-blur transition hover:bg-sage hover:text-deep sm:left-5"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-sage/30 bg-deep/70 text-mint backdrop-blur transition hover:bg-sage hover:text-deep sm:right-5"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <div className="border-t border-sage/15 bg-deep/80 px-5 py-5 backdrop-blur sm:px-10">
            <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <p className="eyebrow text-sage">{current.category}</p>
                <h3 id="lightbox-title" className="mt-1 text-xl font-bold text-mint">
                  {current.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-mint/70">{current.description}</p>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                {current.link && (
                  <a
                    href={current.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-mint px-5 text-sm font-bold text-deep transition hover:bg-sage"
                  >
                    {current.link.label ?? "View project"} <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                )}
                {total > 1 && (
                  <p className="font-mono text-xs text-sage" aria-live="polite">
                    {samples.indexOf(current) + 1} / {total}
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </Modal>
  );
}

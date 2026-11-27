"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
  /** Re-trigger every time it scrolls into view. Default: animate once. */
  repeat?: boolean;
};

/** Fades + lifts content in as it enters the viewport. */
export function Reveal({ children, delay = 0, y = 28, x = 0, className, repeat = false }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: !repeat, margin: "0px 0px -70px 0px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

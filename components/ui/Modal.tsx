"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  /** id of the element that titles the dialog */
  labelledBy: string;
  children: ReactNode;
  /** Visual variant: panel = centred card, full = edge-to-edge (lightbox). */
  variant?: "panel" | "full";
  /** Extra keydown handler (e.g. arrow navigation for the lightbox). */
  onKeyDown?: (e: KeyboardEvent) => void;
  closeLabel?: string;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, iframe, [tabindex]:not([tabindex="-1"])';

/**
 * Accessible dialog: portal, focus trap, Esc to close, scroll lock, focus restore.
 * Used by the project modal and the gallery lightbox.
 */
export function Modal({
  open,
  onClose,
  labelledBy,
  children,
  variant = "panel",
  onKeyDown,
  closeLabel = "Close dialog",
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const onKeyDownRef = useRef(onKeyDown);
  useEffect(() => {
    onCloseRef.current = onClose;
    onKeyDownRef.current = onKeyDown;
  });

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;

    // Scroll lock without layout shift
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPad = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>("[data-autofocus]") ?? panel;
    first?.focus({ preventScroll: true });

    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      onKeyDownRef.current?.(e);
      if (e.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => !el.hasAttribute("disabled") && el.offsetParent !== null,
      );
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      const active = document.activeElement;
      // Focus escaped the dialog (e.g. the focused button was removed): pull it back in.
      if (!active || !panel.contains(active)) {
        e.preventDefault();
        (e.shiftKey ? lastEl : firstEl).focus();
        return;
      }
      if (e.shiftKey && (active === firstEl || active === panel)) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && active === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", handle);
    return () => {
      document.removeEventListener("keydown", handle);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPad;
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  // false on the server and during hydration, true afterwards — keeps the portal hydration-safe
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  if (!mounted) return null;

  const full = variant === "full";

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="modal"
          className={`fixed inset-0 z-[100] flex ${full ? "" : "items-start justify-center overflow-y-auto p-3 sm:p-6 lg:p-10"}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            aria-hidden="true"
            className="fixed inset-0 bg-deep/85 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            className={
              full
                ? "relative z-10 flex h-dvh w-full flex-col outline-none"
                : "glass-solid relative z-10 my-auto w-full max-w-6xl rounded-lg outline-none"
            }
            initial={{ opacity: 0, y: 28, scale: full ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: full ? 1 : 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="absolute right-3 top-3 z-20 inline-flex size-10 items-center justify-center rounded-full border border-sage/30 bg-deep/70 text-mint backdrop-blur transition hover:border-sage hover:bg-sage hover:text-deep sm:right-4 sm:top-4"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

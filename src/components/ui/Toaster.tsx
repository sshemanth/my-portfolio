"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { TOAST } from "@/lib/events";

/** One polite status line at the bottom of the screen: "Email copied". */
export function Toaster() {
  const [note, setNote] = useState<{ id: number; text: string } | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const show = (event: Event) => {
      setNote({ id: Date.now(), text: (event as CustomEvent<string>).detail });
      clearTimeout(timer);
      timer = setTimeout(() => setNote(null), 2200);
    };
    window.addEventListener(TOAST, show);
    return () => {
      window.removeEventListener(TOAST, show);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      data-no-print
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
    >
      <AnimatePresence>
        {note && (
          <motion.p
            key={note.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.16 }}
            className="rounded-sm bg-ink px-4 py-2.5 text-small font-medium text-white shadow-lift"
          >
            {note.text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

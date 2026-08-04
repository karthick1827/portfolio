"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Coffee } from "lucide-react";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/** A small, tasteful easter egg for anyone who explores the whole site. */
export default function EasterEgg() {
  const [unlocked, setUnlocked] = useState(false);
  const progress = useRef<string[]>([]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const next = [...progress.current, e.key].slice(-KONAMI.length);
      progress.current = next;
      if (next.join(",") === KONAMI.join(",")) {
        progress.current = [];
        setUnlocked(true);
        window.setTimeout(() => setUnlocked(false), 3000);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AnimatePresence>
      {unlocked && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="pointer-events-none fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2"
        >
          <div className="glass-strong flex items-center gap-3 rounded-2xl px-5 py-3.5 shadow-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-amber/15 text-accent-amber">
              <Coffee size={18} />
            </span>
            <div>
              <p className="font-display text-sm font-semibold">
                You found the secret shortcut
              </p>
              <p className="text-xs text-muted">
                Thanks for exploring the whole workspace ☕
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

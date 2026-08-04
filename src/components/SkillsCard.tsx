"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers } from "lucide-react";
import CardHeader from "./CardHeader";
import { skills } from "@/data/resume-data";
import { SKILL_ICONS } from "@/data/skill-icons";
import { cn } from "@/lib/utils";

const CATEGORIES = Object.keys(skills) as (keyof typeof skills)[];

export default function SkillsCard() {
  const [active, setActive] = useState<keyof typeof skills>(CATEGORIES[0]);

  return (
    <motion.div
      id="skills"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="card-surface warm-border card-lift flex flex-col rounded-3xl p-6"
    >
      <CardHeader icon={Layers} title="Skills" subtitle="Technologies I work with" />

      <div className="flex gap-5">
        <div className="flex shrink-0 flex-col gap-1 border-r border-white/[0.06] pr-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              data-cursor-hover
              className={cn(
                "rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors",
                active === cat
                  ? "bg-accent-violet/15 text-accent-violet"
                  : "text-muted hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-3 gap-2.5"
            >
              {skills[active].map((s) => {
                const meta = SKILL_ICONS[s];
                const Icon = meta?.Icon;
                return (
                  <div
                    key={s}
                    data-cursor-hover
                    title={s}
                    className="card-lift flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-3 text-center"
                  >
                    {Icon && (
                      <Icon size={20} color={meta.color} />
                    )}
                    <span className="line-clamp-1 text-[10px] leading-tight text-muted-2">
                      {s.replace(" (Fundamentals)", "")}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

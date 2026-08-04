"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Milestone, CheckCircle2, GraduationCap, ChevronDown } from "lucide-react";
import CardHeader from "./CardHeader";
import { experience, education } from "@/data/resume-data";

export default function ExperienceCard() {
  const [showEarlier, setShowEarlier] = useState(false);
  const [primaryEdu, ...earlierEdu] = education;

  return (
    <motion.div
      id="experience"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="card-surface warm-border card-lift rounded-3xl p-6"
    >
      <CardHeader icon={Milestone} title="Experience" subtitle="My professional journey" />

      <div className="relative ml-2 border-l-2 border-white/[0.08] pl-6">
        {experience.map((job) => (
          <div key={job.company} className="relative mb-6 last:mb-0">
            <span
              className={`absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-bg-1 ${
                job.current ? "bg-accent-cyan" : "bg-accent-indigo"
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="font-display text-sm font-semibold">{job.role}</h3>
              <span className="chip shrink-0">
                {job.start} — {job.end}
              </span>
            </div>
            <p className="text-xs font-medium text-accent-cyan">
              {job.company}, {job.location}
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {job.bullets.slice(0, 3).map((b) => (
                <li key={b} className="flex gap-2 text-xs text-muted-2">
                  <CheckCircle2
                    size={13}
                    className="mt-0.5 shrink-0 text-accent-violet"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Education folded into the same timeline */}
        <div className="relative">
          <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-bg-1 bg-accent-amber" />
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="font-display text-sm font-semibold">
              {primaryEdu.credential}
            </h3>
            <span className="chip shrink-0">
              {primaryEdu.start} — {primaryEdu.end}
            </span>
          </div>
          <p className="text-xs font-medium text-accent-amber">
            {primaryEdu.school}
          </p>
          <p className="mt-1 text-xs text-muted-2">{primaryEdu.detail}</p>

          <button
            onClick={() => setShowEarlier((v) => !v)}
            data-cursor-hover
            className="mt-2.5 flex items-center gap-1 text-[11px] font-medium text-muted transition-colors hover:text-foreground"
          >
            <GraduationCap size={12} />
            {showEarlier ? "Hide" : "Show"} earlier education
            <ChevronDown
              size={12}
              className={`transition-transform ${showEarlier ? "rotate-180" : ""}`}
            />
          </button>

          <AnimatePresence>
            {showEarlier && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-2.5 space-y-2 border-t border-white/[0.06] pt-2.5">
                  {earlierEdu.map((e) => (
                    <div key={e.school} className="text-xs">
                      <span className="font-medium text-muted-2">
                        {e.credential}
                      </span>{" "}
                      <span className="text-muted">
                        — {e.school} · {e.detail} · {e.start}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

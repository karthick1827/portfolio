"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Puzzle, GraduationCap, Users, Hammer, X } from "lucide-react";
import CardHeader from "./CardHeader";

const TRAITS = [
  { icon: Puzzle, label: "Problem Solver" },
  { icon: GraduationCap, label: "Lifelong Learner" },
  { icon: Users, label: "Team Player" },
  { icon: Hammer, label: "Always Building" },
];

const STICKIES = [
  { text: "Discipline", rotate: -6, color: "bg-accent-amber/20 text-accent-amber" },
  { text: "Consistency", rotate: 4, color: "bg-accent-cyan/20 text-accent-cyan" },
  { text: "Focus", rotate: -3, color: "bg-accent-violet/20 text-accent-violet" },
  { text: "Progress", rotate: 5, color: "bg-emerald-500/20 text-emerald-400" },
];

export default function AboutCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      id="about"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="card-surface warm-border card-lift flex flex-col rounded-3xl p-6"
    >
      <CardHeader icon={User} title="About Me" subtitle="A little about how I work" />

      <p className="text-sm leading-relaxed text-muted-2">
        A Full Stack Developer Trainee who loves turning ideas into real
        products. I enjoy the whole journey — from a rough idea on a
        notebook page to a working database-backed feature in production.
      </p>

      <ul className="mt-5 grid grid-cols-2 gap-2.5">
        {TRAITS.map((t) => (
          <li
            key={t.label}
            className="flex items-center gap-2 rounded-xl bg-white/[0.03] px-3 py-2.5 text-xs font-medium"
          >
            <t.icon size={14} className="text-accent-cyan" />
            {t.label}
          </li>
        ))}
      </ul>

      {/* mini "workspace corner" illustration — monitor + sticky notes, CSS only */}
      <div className="relative mt-6 flex h-28 items-center justify-center gap-3 overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-br from-bg-2 to-bg-1 px-4">
        <div className="flex h-14 w-16 shrink-0 flex-col items-center justify-center rounded-md border border-white/10 bg-bg-0 shadow-inner">
          <span className="font-display text-sm font-bold text-accent-cyan">
            {"</>"}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {STICKIES.map((s) => (
            <span
              key={s.text}
              className={`rounded-sm px-1.5 py-1 text-center text-[9px] font-medium leading-tight ${s.color}`}
              style={{ transform: `rotate(${s.rotate}deg)` }}
            >
              {s.text}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={() => setExpanded(true)}
        data-cursor-hover
        className="mt-5 flex items-center justify-center gap-1.5 rounded-xl border border-white/10 py-2.5 text-sm font-medium text-muted transition-colors hover:border-accent-violet/40 hover:text-foreground"
      >
        More About Me →
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpanded(false)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="card-surface relative max-w-lg rounded-3xl p-7"
            >
              <button
                onClick={() => setExpanded(false)}
                className="absolute right-5 top-5 rounded-full p-1.5 text-muted hover:text-foreground"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <h3 className="font-display text-lg font-semibold">My Story</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-2">
                I&apos;m a Full Stack Developer Trainee at ACL Digital,
                Chennai, working across the React/Next.js frontend and
                Node.js backend with relational and NoSQL databases. My path
                started in data analytics and software testing — I completed
                a manual testing internship at Brandwaves and picked up
                certifications in AWS, Oracle Cloud GenAI, and data
                analytics — before moving fully into full-stack development.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-2">
                Outside of work, I build personal projects end-to-end — from
                a property-management platform (Gradient Nexus) to hardware
                projects like a smart IoT umbrella that led to a filed
                Indian patent application. I care about writing code that&apos;s
                easy for the next person — often future me — to read.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

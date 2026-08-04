"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail, Download, FolderGit2, Award, GraduationCap, Clock3 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { personal, certifications } from "@/data/resume-data";

const DeskScene3D = dynamic(() => import("./DeskScene3D"), { ssr: false });

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const speed = deleting ? 45 : 85;
    const pause = 1500;

    const timeout = setTimeout(() => {
      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), pause);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((i) => i + 1);
        return;
      }
      setText((t) =>
        deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words]);

  return text;
}

const STATS = [
  { label: "Since", value: "Mar 2026", Icon: Clock3 },
  { label: "Projects Shipped", value: "3+", Icon: FolderGit2 },
  { label: "Certifications", value: `${certifications.length}`, Icon: GraduationCap },
  { label: "Patent Filed", value: "1", Icon: Award },
];

export default function Hero() {
  const typed = useTypewriter(personal.titles);

  return (
    <section id="home" className="relative flex h-full flex-col">
      <div className="flex flex-1 flex-col">
        <div className="card-surface warm-border relative flex flex-1 flex-col overflow-hidden rounded-3xl">
        <div className="relative flex-1">
          {/* 3D desk scene, right-confined so it never fights the text */}
          <div className="absolute inset-y-0 right-0 hidden w-[58%] md:block">
            <DeskScene3D />
            {/* neon sign overlay */}
            <div className="pointer-events-none absolute right-10 top-10 select-none text-right font-display text-xl font-semibold leading-tight tracking-wide text-accent-cyan opacity-80 [text-shadow:0_0_18px_rgba(6,182,212,0.55)] xl:text-2xl">
              CODE<br />CREATE<br />SOLVE<br />REPEAT
            </div>
            {/* nameplate overlay */}
            <div className="pointer-events-none absolute bottom-8 right-10 rounded-lg border border-white/10 bg-bg-0/60 px-4 py-2 text-right backdrop-blur-sm">
              <p className="font-display text-xs font-bold tracking-[0.15em] text-foreground">
                KARTHICK N
              </p>
              <p className="text-[10px] tracking-wide text-accent-amber">
                FULL STACK DEVELOPER
              </p>
            </div>
          </div>

          {/* left → transparent gradient for legibility over the scene */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg-1 via-bg-1/85 lg:via-bg-1/55 to-transparent" />

          <div className="relative z-10 max-w-2xl px-6 py-14 sm:px-10 sm:py-16 lg:max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs text-muted"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
              </span>
              Open to opportunities · Chennai, IN
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient">{personal.name.split(" ")[0]}</span>
              <span className="text-gradient block">
                {personal.name.split(" ").slice(1).join(" ")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-4 font-display text-lg text-accent-cyan sm:text-xl"
            >
              {typed}
              <span className="animate-pulse-soft">|</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-5 max-w-md text-base text-muted-2 sm:text-lg"
            >
              I build modern, scalable web applications that solve real
              problems and create meaningful digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                data-cursor-hover
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-indigo to-accent-violet px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-violet/25 transition-transform hover:scale-105"
              >
                Explore My Work <ArrowDown size={15} className="-rotate-90" />
              </a>
              <a
                href="/Karthick_N_Resume.pdf"
                download
                data-cursor-hover
                className="warm-border flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-foreground transition-transform hover:scale-105"
              >
                <Download size={16} /> Download Resume
              </a>
              <a
                href="#contact"
                data-cursor-hover
                className="flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                <Mail size={16} /> Let&apos;s Talk
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-5 flex items-center gap-2"
            >
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="rounded-full glass p-2.5 text-muted transition-colors hover:text-foreground"
                aria-label="GitHub"
              >
                <GithubIcon size={17} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="rounded-full glass p-2.5 text-muted transition-colors hover:text-foreground"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={17} />
              </a>
            </motion.div>
          </div>
        </div>

          {/* stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="relative z-10 grid grid-cols-2 gap-px border-t border-white/[0.06] bg-white/[0.03] sm:grid-cols-4"
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-2.5 bg-bg-1/40 px-5 py-4 backdrop-blur-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-violet/10 text-accent-violet">
                  <s.Icon size={15} />
                </span>
                <div>
                  <div className="font-display text-sm font-bold leading-none">
                    {s.value}
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-wide text-muted">
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.a
          href="#about"
          data-cursor-hover
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mx-auto mt-6 flex w-fit flex-col items-center gap-1 text-muted"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">
            Scroll down to explore
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            <ArrowDown size={14} />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}

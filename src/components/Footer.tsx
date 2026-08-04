"use client";

import { motion } from "framer-motion";
import { ArrowUp, Mail, Quote } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { personal } from "@/data/resume-data";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10 px-4 pb-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1800px]">
        {/* quote bar */}
        <div className="card-surface mb-8 flex items-center justify-center gap-3 rounded-2xl px-6 py-5 text-center">
          <Quote size={16} className="hidden shrink-0 text-accent-violet sm:block" />
          <p className="text-sm text-muted-2">
            &ldquo;Code is not just what I write, it&apos;s how I{" "}
            <span className="font-medium text-accent-violet">
              solve problems
            </span>
            .&rdquo;
          </p>
        </div>

        <div className="card-surface rounded-3xl px-6 py-10 sm:px-10">
          <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
            <div>
              <a href="#home" className="font-display text-xl font-bold text-gradient">
                Karthick N.
              </a>
              <p className="mt-2 max-w-xs text-sm text-muted">
                Full Stack Developer building thoughtful, well-crafted web
                experiences.
              </p>
              <div className="mt-4 flex justify-center gap-3 sm:justify-start">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full glass p-2.5 text-muted transition-colors hover:text-foreground"
                  aria-label="GitHub"
                >
                  <GithubIcon size={16} />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full glass p-2.5 text-muted transition-colors hover:text-foreground"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={16} />
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  className="rounded-full glass p-2.5 text-muted transition-colors hover:text-foreground"
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">
                Quick Links
              </h4>
              <ul className="mt-3 space-y-2">
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">
                Resume
              </h4>
              <a
                href="/Karthick_N_Resume.pdf"
                download
                className="mt-3 inline-block rounded-full bg-gradient-to-r from-accent-indigo to-accent-violet px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-105"
              >
                Download PDF
              </a>
            </div>
          </div>

          <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center gap-4 border-t border-white/[0.06] pt-6 text-xs text-muted sm:flex-row sm:justify-between">
            <p>© {year} Karthick N. Built with Next.js, Tailwind &amp; Three.js.</p>
            <motion.a
              href="#home"
              data-cursor-hover
              whileHover={{ y: -3 }}
              className="flex items-center gap-1.5 rounded-full glass px-3 py-1.5"
            >
              Back to top <ArrowUp size={13} />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}

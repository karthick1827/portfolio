"use client";

import { motion } from "framer-motion";
import { Download, Mail, Phone, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import {
  personal,
  experience,
  education,
  projects,
  skills,
  certifications,
  achievements,
} from "@/data/resume-data";

/**
 * A clean, single-column, print-friendly resume view — what "Recruiter Mode"
 * swaps the immersive dashboard for. No 3D, no carousels, just the facts.
 */
export default function RecruiterView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6"
    >
      <div className="card-surface rounded-3xl p-8 sm:p-12 print:border-0 print:bg-white print:text-black print:shadow-none">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <h1 className="font-display text-2xl font-bold sm:text-3xl">
              {personal.name}
            </h1>
            <p className="mt-1 text-accent-cyan">{personal.role}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-2">
              <span className="flex items-center gap-1.5">
                <Mail size={12} /> {personal.email}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone size={12} /> {personal.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={12} /> {personal.location}
              </span>
              <a href={personal.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-foreground">
                <GithubIcon size={12} /> {personal.githubLabel}
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-foreground">
                <LinkedinIcon size={12} /> {personal.linkedinLabel}
              </a>
            </div>
          </div>
          <a
            href="/Karthick_N_Resume.pdf"
            download
            data-cursor-hover
            className="flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-accent-indigo to-accent-violet px-4 py-2 text-sm font-semibold text-white print:hidden"
          >
            <Download size={15} /> Download PDF
          </a>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-muted-2">
          {personal.summary}
        </p>

        <Section title="Experience">
          {experience.map((job) => (
            <div key={job.company} className="mb-4 last:mb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold">{job.role}</h3>
                <span className="text-xs text-muted">
                  {job.start} — {job.end}
                </span>
              </div>
              <p className="text-xs font-medium text-accent-cyan">
                {job.company}, {job.location}
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-muted-2">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Projects">
          {projects.map((p) => (
            <div key={p.slug} className="mb-3 last:mb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold">{p.name}</h3>
                {p.period && <span className="text-xs text-muted">{p.period}</span>}
              </div>
              <p className="text-xs text-muted-2">{p.description}</p>
            </div>
          ))}
        </Section>

        <Section title="Skills">
          <div className="space-y-1.5 text-xs">
            {Object.entries(skills).map(([cat, list]) => (
              <div key={cat}>
                <span className="font-semibold text-foreground">{cat}: </span>
                <span className="text-muted-2">{list.join(", ")}</span>
              </div>
            ))}
          </div>
        </Section>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          <Section title="Education">
            {education.map((e) => (
              <div key={e.school} className="mb-2 text-xs last:mb-0">
                <span className="font-semibold text-foreground">{e.credential}</span>
                <br />
                <span className="text-muted-2">
                  {e.school} · {e.detail} · {e.start === e.end ? e.start : `${e.start}–${e.end}`}
                </span>
              </div>
            ))}
          </Section>

          <Section title="Certifications">
            <ul className="list-disc space-y-1 pl-4 text-xs text-muted-2">
              {certifications.map((c) => (
                <li key={c.name}>
                  {c.name} — {c.issuer}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <Section title="Achievements">
          {achievements.map((a) => (
            <p key={a.title} className="text-xs text-muted-2">
              <span className="font-semibold text-accent-amber">{a.title}</span> — {a.detail}
            </p>
          ))}
        </Section>
      </div>
    </motion.div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 border-t border-white/10 pt-5">
      <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-accent-violet">
        {title}
      </h2>
      {children}
    </div>
  );
}

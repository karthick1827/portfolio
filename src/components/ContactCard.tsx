"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Copy, Check, Send } from "lucide-react";
import CardHeader from "./CardHeader";
import { GithubIcon, LinkedinIcon } from "./icons";
import { personal } from "@/data/resume-data";

export default function ContactCard() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable — silently ignore
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <motion.div
      id="contact"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="card-surface warm-border card-lift rounded-3xl p-6"
    >
      <CardHeader icon={Send} title="Let's Connect" subtitle="Let's build something amazing together!" />

      <div className="mb-4 space-y-2 text-xs">
        <button
          onClick={copyEmail}
          data-cursor-hover
          className="flex w-full items-center gap-2.5 rounded-lg px-1 py-1 text-left text-muted-2 transition-colors hover:text-foreground"
        >
          <Mail size={13} className="text-accent-cyan" />
          <span className="truncate">{personal.email}</span>
          <span className="ml-auto shrink-0">{copied ? <Check size={12} /> : <Copy size={12} />}</span>
        </button>
        <a
          href={personal.linkedin}
          target="_blank"
          rel="noreferrer"
          data-cursor-hover
          className="flex items-center gap-2.5 px-1 py-1 text-muted-2 transition-colors hover:text-foreground"
        >
          <LinkedinIcon size={13} className="text-accent-indigo" />
          <span className="truncate">{personal.linkedinLabel}</span>
        </a>
        <a
          href={personal.github}
          target="_blank"
          rel="noreferrer"
          data-cursor-hover
          className="flex items-center gap-2.5 px-1 py-1 text-muted-2 transition-colors hover:text-foreground"
        >
          <GithubIcon size={13} className="text-foreground" />
          <span className="truncate">{personal.githubLabel}</span>
        </a>
        <div className="flex items-center gap-2.5 px-1 py-1 text-muted-2">
          <MapPin size={13} className="text-accent-amber" />
          <span>{personal.location}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          <input
            required
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs outline-none transition-colors focus:border-accent-violet"
          />
          <input
            required
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs outline-none transition-colors focus:border-accent-violet"
          />
        </div>
        <textarea
          required
          rows={3}
          placeholder="Your Message"
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs outline-none transition-colors focus:border-accent-violet"
        />
        <button
          type="submit"
          data-cursor-hover
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent-indigo to-accent-violet py-2.5 text-xs font-semibold text-white transition-transform hover:scale-[1.01]"
        >
          <Send size={13} /> {sent ? "Opening your email app…" : "Send Message"}
        </button>
      </form>
    </motion.div>
  );
}

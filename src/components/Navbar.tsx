"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Briefcase, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRecruiterMode } from "./RecruiterModeContext";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");
  const { recruiterMode, toggle } = useRecruiterMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (recruiterMode) return;
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => !!el
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [recruiterMode]);

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 lg:px-8"
      >
        <nav
          className={cn(
            "flex w-full max-w-[1800px] items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300",
            scrolled ? "glass-strong shadow-lg shadow-black/30" : "glass"
          )}
        >
          <a href="#home" className="flex items-center gap-2.5" data-cursor-hover>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent-indigo to-accent-violet font-display text-sm font-bold text-white">
              K
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight sm:inline">
              KARTHICK N
            </span>
          </a>

          {!recruiterMode && (
            <ul className="hidden items-center gap-1 lg:flex">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor-hover
                    className={cn(
                      "relative rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-foreground",
                      active === link.href && "text-foreground"
                    )}
                  >
                    {link.label}
                    {active === link.href && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-accent-indigo to-accent-violet"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              data-cursor-hover
              className={cn(
                "hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors sm:flex",
                recruiterMode
                  ? "bg-gradient-to-r from-accent-indigo to-accent-violet text-white"
                  : "glass text-muted hover:text-foreground"
              )}
            >
              {recruiterMode ? <LayoutGrid size={14} /> : <Briefcase size={14} />}
              {recruiterMode ? "Exit Recruiter Mode" : "Recruiter Mode"}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="rounded-full p-2 text-foreground lg:hidden"
              aria-label="Toggle menu"
              data-cursor-hover
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong fixed inset-x-4 top-20 z-40 rounded-2xl p-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {!recruiterMode &&
              LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-white/5 hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            <li>
              <button
                onClick={() => {
                  toggle();
                  setOpen(false);
                }}
                className="mt-1 flex w-full items-center gap-1.5 rounded-lg bg-gradient-to-r from-accent-indigo to-accent-violet px-3 py-2.5 text-sm font-medium text-white"
              >
                {recruiterMode ? <LayoutGrid size={14} /> : <Briefcase size={14} />}
                {recruiterMode ? "Exit Recruiter Mode" : "Recruiter Mode"}
              </button>
            </li>
          </ul>
        </motion.div>
      )}
    </>
  );
}

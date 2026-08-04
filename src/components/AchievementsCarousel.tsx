"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
  FileText,
  Cloud,
  GraduationCap,
  Code2,
  BarChart3,
  Award,
} from "lucide-react";
import CardHeader from "./CardHeader";
import { certifications, achievements } from "@/data/resume-data";
import { cn } from "@/lib/utils";

function badgeVisual(issuer: string) {
  if (/oracle|aws|cloud/i.test(issuer)) return { Icon: Cloud, color: "text-accent-cyan", bg: "bg-accent-cyan/20" };
  if (/nptel|coursera|great learning/i.test(issuer)) return { Icon: GraduationCap, color: "text-accent-indigo", bg: "bg-accent-indigo/20" };
  if (/udemy|javascript/i.test(issuer)) return { Icon: Code2, color: "text-accent-violet", bg: "bg-accent-violet/20" };
  if (/accenture|forage|analytics/i.test(issuer)) return { Icon: BarChart3, color: "text-accent-amber", bg: "bg-accent-amber/20" };
  return { Icon: Award, color: "text-accent-amber", bg: "bg-accent-amber/20" };
}

export default function AchievementsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false, dragFree: true });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [viewAll, setViewAll] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    // Sync initial button state from the embla instance once it mounts.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  const patent = achievements[0];

  return (
    <motion.div
      id="achievements"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="card-surface warm-border card-lift rounded-3xl p-6"
    >
      <CardHeader
        icon={Trophy}
        title="Achievements"
        subtitle="Milestones that motivate me"
        action={
          <button
            onClick={() => setViewAll(true)}
            data-cursor-hover
            className="text-xs font-medium text-accent-violet hover:underline"
          >
            View All
          </button>
        }
      />

      {/* patent highlight */}
      <button
        onClick={() => setPreview("/certificates/patent.jpg")}
        data-cursor-hover
        className="warm-border mb-4 flex w-full items-center gap-3 rounded-2xl border border-accent-amber/20 bg-accent-amber/5 p-3.5 text-left"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-amber/15 text-accent-amber">
          <Award size={18} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-accent-amber">
            {patent.title}
          </p>
          <p className="line-clamp-1 text-xs text-muted">{patent.detail}</p>
        </div>
      </button>

      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-2">
            {certifications.map((cert) => {
              const { Icon, color, bg } = badgeVisual(cert.issuer);
              return (
                <button
                  key={cert.name}
                  onClick={() => setPreview(cert.image)}
                  data-cursor-hover
                  className="card-lift min-w-[6.75rem] shrink-0 rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 text-left"
                >
                  <span className={cn("flex h-7 w-7 items-center justify-center rounded-md", bg, color)}>
                    <Icon size={13} />
                  </span>
                  <p className="mt-2 line-clamp-2 text-[10px] font-semibold leading-snug">
                    {cert.name}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[9px] text-muted">
                    {cert.issuer}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 flex justify-end gap-1.5">
          <button
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canPrev}
            className="rounded-full border border-white/10 p-1.5 text-muted transition-colors hover:text-foreground disabled:opacity-30"
            aria-label="Previous"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canNext}
            className="rounded-full border border-white/10 p-1.5 text-muted transition-colors hover:text-foreground disabled:opacity-30"
            aria-label="Next"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* View All modal */}
      <AnimatePresence>
        {viewAll && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewAll(false)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="card-surface max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-7"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold">
                  All Certifications
                </h3>
                <button onClick={() => setViewAll(false)} className="rounded-full p-1.5 text-muted hover:text-foreground">
                  <X size={18} />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {certifications.map((cert) => {
                  const { Icon, color, bg } = badgeVisual(cert.issuer);
                  return (
                  <button
                    key={cert.name}
                    onClick={() => setPreview(cert.image)}
                    data-cursor-hover
                    className="card-lift flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-left"
                  >
                    <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", bg, color)}>
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold leading-snug">{cert.name}</p>
                      <p className="mt-0.5 text-xs text-accent-cyan">{cert.issuer}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
                        <span>{cert.date}</span>
                        {cert.detail && <span>· {cert.detail}</span>}
                      </div>
                      {cert.verify && (
                        <a
                          href={cert.verify}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="mt-1.5 inline-flex items-center gap-1 text-xs text-accent-indigo hover:underline"
                        >
                          Verify <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* image preview lightbox */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-[250] flex items-center justify-center bg-black/85 p-6 backdrop-blur-sm"
          >
            <button
              className="absolute right-6 top-6 rounded-full glass p-2 text-foreground"
              onClick={() => setPreview(null)}
              aria-label="Close preview"
            >
              <X size={18} />
            </button>
            {preview.endsWith(".pdf") ? (
              <a
                href={preview}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="glass flex items-center gap-2 rounded-2xl px-6 py-4 text-sm text-foreground underline"
              >
                <FileText size={16} /> Open PDF certificate in a new tab
              </a>
            ) : (
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[85vh] max-w-[92vw]"
              >
                <Image
                  src={preview}
                  alt="Certificate preview"
                  width={1000}
                  height={750}
                  className="max-h-[85vh] w-auto rounded-xl object-contain shadow-2xl"
                />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

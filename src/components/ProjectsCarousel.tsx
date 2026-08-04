"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import {
  FolderKanban,
  ChevronLeft,
  ChevronRight,
  Building2,
  Umbrella,
  Bot,
  Award,
  ArrowUpRight,
} from "lucide-react";
import CardHeader from "./CardHeader";
import { projects, type Project } from "@/data/resume-data";
import { cn } from "@/lib/utils";

const PROJECT_VISUAL: Record<
  string,
  { Icon: typeof Building2; gradient: string }
> = {
  "gradient-nexus": {
    Icon: Building2,
    gradient: "from-accent-indigo/30 via-accent-violet/20 to-transparent",
  },
  "smart-umbrella": {
    Icon: Umbrella,
    gradient: "from-accent-amber/25 via-accent-violet/15 to-transparent",
  },
  "hospital-sanitizer-robot": {
    Icon: Bot,
    gradient: "from-accent-cyan/25 via-accent-indigo/15 to-transparent",
  },
};

function ProjectSlide({ project }: { project: Project }) {
  const visual = PROJECT_VISUAL[project.slug];
  const stack = [
    ...(project.frontend ?? []),
    ...(project.backend ?? []),
    ...(project.tech ?? []),
  ];

  return (
    <div className="min-w-0 shrink-0 grow-0 basis-[46%] px-1 sm:basis-[36%]">
      <div className="card-lift flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02]">
        <div
          className={cn(
            "relative flex h-20 items-center justify-center bg-gradient-to-br",
            visual?.gradient
          )}
        >
          {visual && <visual.Icon size={26} className="text-foreground/70" />}
          {project.featured && (
            <span className="absolute left-2 top-2 rounded-full border border-accent-violet/40 bg-bg-0/50 px-1.5 py-0.5 text-[9px] text-accent-violet">
              Featured
            </span>
          )}
          {project.patent && (
            <span className="absolute right-2 top-2 flex items-center gap-0.5 rounded-full border border-accent-amber/40 bg-bg-0/50 px-1.5 py-0.5 text-[9px] text-accent-amber">
              <Award size={9} /> Patent
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-3">
          <h3 className="font-display text-xs font-semibold leading-tight">{project.name}</h3>
          <p className="mt-1 line-clamp-2 text-[10px] text-muted-2">
            {project.description}
          </p>

          <div className="mt-2 flex flex-wrap gap-1">
            {stack.slice(0, 2).map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-[9px] text-muted">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between pt-2.5">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="ml-auto flex h-6 w-6 items-center justify-center rounded-full border border-white/10 text-foreground transition-colors hover:border-accent-violet/40"
                aria-label={`View ${project.name} on GitHub`}
              >
                <ArrowUpRight size={12} />
              </a>
            ) : (
              <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-full border border-white/10 text-muted">
                <ArrowUpRight size={12} />
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
  });
  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    // Sync initial slide/button state from the embla instance once it
    // mounts, then subscribe to its own change events going forward.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <motion.div
      id="projects"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="card-surface warm-border card-lift rounded-3xl p-6"
    >
      <CardHeader
        icon={FolderKanban}
        title="Projects"
        subtitle="Things I've built with passion"
        action={
          <div className="flex gap-1.5">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canPrev}
              data-cursor-hover
              className="rounded-full border border-white/10 p-1.5 text-muted transition-colors hover:text-foreground disabled:opacity-30"
              aria-label="Previous project"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canNext}
              data-cursor-hover
              className="rounded-full border border-white/10 p-1.5 text-muted transition-colors hover:text-foreground disabled:opacity-30"
              aria-label="Next project"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        }
      />

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {projects.map((p) => (
            <ProjectSlide key={p.slug} project={p} />
          ))}
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-1.5">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            onClick={() => emblaApi?.scrollTo(i)}
            aria-label={`Go to ${p.name}`}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === selected ? "w-5 bg-accent-violet" : "w-1.5 bg-white/15"
            )}
          />
        ))}
      </div>
    </motion.div>
  );
}

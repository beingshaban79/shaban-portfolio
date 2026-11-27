"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Layers, Smartphone } from "lucide-react";
import { Section, SectionHeading } from "@/components/shared/section";
import { ProjectCard } from "@/components/projects/project-card";
import { SystemCard } from "@/components/projects/system-card";
import { ProjectDialog } from "@/components/projects/project-dialog";
import { projects, type Project } from "@/data/projects";

/**
 * Two groups, each with its own layout:
 *
 *   Mobile apps & games      — the portrait phone-card grid.
 *   Full-stack & web systems — wide case-study rows with a landscape preview.
 *
 * Mixing the two in one grid made a browser window in a portrait card look like
 * an afterthought, and made it hard to see at a glance which work is mobile and
 * which is web/back-end. Each project picks its group with `category` in
 * projects.ts (default "mobile").
 *
 * Within a group: featured first, then anything with screenshots, then the
 * rest, keeping the authored order otherwise (Array.prototype.sort is stable).
 * A card with an empty frame is a weaker thing to lead with than a real screen,
 * and when a project gets its captures it rises on its own.
 */
const rank = (p: Project) => (p.featured ? 0 : p.screenshots.length > 0 ? 1 : 2);

function GroupHeading({
  id,
  icon: Icon,
  title,
  count,
  description,
}: {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  count: number;
  description: string;
}) {
  return (
    <div id={id} className="mb-8 flex items-start gap-4 border-b border-edge pb-5">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-violet-bright/25 bg-violet-accent/10">
        <Icon className="size-4.5 text-[color-mix(in_oklab,var(--color-violet-bright)_80%,white)]" />
      </span>
      <div>
        <div className="flex items-center gap-2.5">
          <h3 className="font-display text-xl font-semibold text-ink md:text-2xl">{title}</h3>
          <span className="rounded-full border border-edge bg-white/[0.05] px-2 py-0.5 text-xs font-medium text-ink-muted">
            {count}
          </span>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-muted">{description}</p>
      </div>
    </div>
  );
}

export function Projects() {
  const reduced = useReducedMotion();
  const [active, setActive] = React.useState<Project | null>(null);
  const [open, setOpen] = React.useState(false);

  const { mobile, fullstack } = React.useMemo(() => {
    const sorted = [...projects].sort((a, b) => rank(a) - rank(b));
    return {
      mobile: sorted.filter((p) => (p.category ?? "mobile") === "mobile"),
      fullstack: sorted.filter((p) => p.category === "fullstack"),
    };
  }, []);

  const openProject = (p: Project) => {
    setActive(p);
    setOpen(true);
  };

  const reveal = (i: number) => ({
    initial: reduced ? undefined : { opacity: 0, y: 18 },
    whileInView: reduced ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-10% 0px" },
    transition: { duration: 0.5, delay: Math.min(i * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Selected work"
        title="Things I've"
        accent="shipped"
        description={`${mobile.length} mobile apps and games, plus ${fullstack.length} full-stack and web systems: client work, product work, and the games and tools I build under my own studio. What I built, the stack it runs on, and exactly which parts were mine.`}
      />

      {/* Jump links to the two groups */}
      {fullstack.length > 0 && (
        <nav aria-label="Project groups" className="-mt-6 mb-12 flex flex-wrap gap-2 md:-mt-10">
          <a
            href="#projects-mobile"
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-ink transition-colors hover:border-white/20"
          >
            <Smartphone className="size-3.5 text-ink-muted" aria-hidden />
            Mobile apps & games
            <span className="text-ink-faint">{mobile.length}</span>
          </a>
          <a
            href="#projects-fullstack"
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-ink transition-colors hover:border-white/20"
          >
            <Layers className="size-3.5 text-ink-muted" aria-hidden />
            Full-stack & web
            <span className="text-ink-faint">{fullstack.length}</span>
          </a>
        </nav>
      )}

      <GroupHeading
        id="projects-mobile"
        icon={Smartphone}
        title="Mobile apps & games"
        count={mobile.length}
        description="iOS and Android apps in React Native and Expo, plus games built in Godot. Most are live on the App Store or Google Play."
      />
      <ul className="grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {mobile.map((p, i) => (
          <motion.li key={p.slug} {...reveal(i)}>
            <ProjectCard project={p} onOpen={() => openProject(p)} />
          </motion.li>
        ))}
      </ul>

      {fullstack.length > 0 && (
        <div className="mt-24 md:mt-28">
          <GroupHeading
            id="projects-fullstack"
            icon={Layers}
            title="Full-stack & web systems"
            count={fullstack.length}
            description="Products with a web side: admin panels, APIs and databases behind a tablet app, and websites, built from the data model up."
          />
          <ul className="grid list-none grid-cols-1 gap-8">
            {fullstack.map((p, i) => (
              <motion.li key={p.slug} {...reveal(i)}>
                <SystemCard project={p} onOpen={() => openProject(p)} flip={i % 2 === 1} />
              </motion.li>
            ))}
          </ul>
        </div>
      )}

      <ProjectDialog project={active} open={open} onOpenChange={setOpen} />
    </Section>
  );
}

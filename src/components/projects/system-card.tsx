"use client";

import { ArrowUpRight, MonitorSmartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import { LandscapeMockup } from "./landscape-mockup";
import { PlatformIcon } from "./platform-icon";
import type { Project } from "@/data/projects";

/**
 * Wide case-study card for full-stack and web projects.
 *
 * Phone cards are portrait and sit three to a row; a browser or tablet screen
 * squeezed into that shape reads as an afterthought. Systems get a full-width
 * row instead: a large landscape preview on one side and the details on the
 * other, alternating sides down the list so the section has rhythm. On phones
 * it stacks, preview first.
 */
export function SystemCard({
  project,
  onOpen,
  flip = false,
}: {
  project: Project;
  onOpen: () => void;
  /** Put the preview on the right (used for every other row). */
  flip?: boolean;
}) {
  const cover = project.screenshots[0];
  const coverFrame = cover?.frame ?? project.frame;
  const frame = coverFrame === "tablet" ? "tablet" : "browser";

  return (
    <SpotlightCard
      className="lg:min-h-[24rem]"
      contentClassName="grid lg:grid-cols-[1.15fr_1fr]"
    >
      {/* Preview */}
      <div
        className={
          "relative flex items-center justify-center overflow-hidden border-b border-edge px-6 py-10 sm:px-10 lg:border-b-0 lg:py-12 " +
          (flip ? "lg:order-2 lg:border-l" : "lg:border-r")
        }
        style={{
          background:
            "radial-gradient(ellipse at 50% 120%, rgba(139,92,246,0.24), transparent 65%)",
        }}
      >
        <div className="w-full transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-1.5">
          {cover ? (
            <LandscapeMockup
              src={cover.src}
              alt={cover.alt}
              frame={frame}
              size="md"
              fluid
              glow={false}
              label={frame === "browser" ? project.browserLabel : undefined}
              className="mx-auto"
            />
          ) : (
            <div className="mx-auto flex aspect-[16/10] w-full max-w-[600px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-edge-strong text-ink-faint">
              <MonitorSmartphone className="size-5" aria-hidden />
              <span className="text-xs">Screenshots coming soon</span>
            </div>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex-1">
          <div className="mb-2 flex items-center gap-2 text-xs text-ink-faint">
            <span>{project.context}</span>
            <span aria-hidden>·</span>
            <span>{project.year}</span>
          </div>

          <h3 className="font-display text-2xl font-semibold leading-snug text-ink">
            {project.name}
          </h3>

          <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">
            {project.pitch}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.platforms.map((p) => (
              <span
                key={p}
                className="inline-flex items-center gap-1 rounded-md bg-white/[0.05] px-2 py-1 text-[0.6875rem] text-ink-muted"
              >
                <PlatformIcon platform={p} />
                {p}
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 7).map((t) => (
              <Badge key={t} variant="default">
                {t}
              </Badge>
            ))}
            {project.tech.length > 7 && (
              <Badge variant="default">+{project.tech.length - 7}</Badge>
            )}
          </div>
        </div>

        <div className="mt-7 flex min-h-[2.75rem] items-center justify-between border-t border-edge pt-4">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-[color-mix(in_oklab,var(--color-cyan-accent)_80%,white)]"
          >
            Case study
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          {(project.live || project.links.live) && <Badge variant="cyan">Live</Badge>}
        </div>
      </div>
    </SpotlightCard>
  );
}

import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Frames for landscape screenshots — the counterpart to PhoneMockup.
 *
 *   "browser" — a desktop browser window (title bar, traffic lights, address
 *               pill) for websites and web admin panels.
 *   "tablet"  — a landscape tablet with an even bezel and a camera dot, for
 *               tablet apps such as a POS.
 *
 * Both expect 16:10 captures (1440×900 browser, 1280×800 tablet). Images are
 * object-cover / object-top, so a slightly different ratio crops the bottom
 * edge rather than letterboxing.
 *
 * One `size` prop drives the width, so every landscape shot across the site
 * shares the same proportions, exactly like the phone frames.
 */

export type LandscapeFrame = "browser" | "tablet";

const SIZES = {
  /** Card thumbnails: fits the 320px-tall card preview with room to breathe. */
  xs: { w: 288, bar: 18, dot: 5, r: "0.7rem", font: "0.5rem" },
  sm: { w: 440, bar: 24, dot: 7, r: "0.9rem", font: "0.625rem" },
  md: { w: 600, bar: 30, dot: 9, r: "1.1rem", font: "0.6875rem" },
  lg: { w: 720, bar: 34, dot: 10, r: "1.25rem", font: "0.75rem" },
} as const;

export type LandscapeSize = keyof typeof SIZES;

/** Screen ratio of the captures (height ÷ width). */
const ASPECT = 10 / 16;

export function LandscapeMockup({
  src,
  alt,
  frame,
  size = "md",
  priority = false,
  glow = true,
  label,
  fluid = false,
  className,
}: {
  src: string;
  alt: string;
  frame: LandscapeFrame;
  size?: LandscapeSize;
  priority?: boolean;
  glow?: boolean;
  /** Text in the browser address pill (e.g. a domain). Browser frame only. */
  label?: string;
  /**
   * Fill the parent's width (capped at the size's width) instead of using a
   * fixed width. `size` still sets the title bar and bezel proportions.
   */
  fluid?: boolean;
  className?: string;
}) {
  const s = SIZES[size];

  const screen = (
    <div
      className="relative w-full overflow-hidden bg-night-panel"
      style={{ aspectRatio: `${1 / ASPECT}` }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`${s.w}px`}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="object-cover object-top"
      />
    </div>
  );

  return (
    <div
      className={cn("relative shrink-0", className)}
      style={fluid ? { width: "100%", maxWidth: s.w } : { width: `min(${s.w}px, 82vw)` }}
    >
      {glow && (
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 -z-1 h-[80%] w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[50px]"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in oklab, var(--color-violet-accent) 70%, transparent), color-mix(in oklab, var(--color-cyan-accent) 55%, transparent))",
          }}
        />
      )}

      {frame === "browser" ? (
        <div
          className="relative overflow-hidden border border-white/12 bg-[#0f0c0a] shadow-[0_26px_60px_-22px_rgba(0,0,0,0.9)]"
          style={{ borderRadius: s.r }}
        >
          {/* Title bar */}
          <div
            className="relative flex items-center border-b border-white/8 bg-gradient-to-b from-white/[0.07] to-white/[0.02] px-[3%]"
            style={{ height: s.bar, gap: s.dot * 0.8 }}
          >
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <span
                key={c}
                aria-hidden
                className="shrink-0 rounded-full opacity-80"
                style={{ width: s.dot, height: s.dot, background: c }}
              />
            ))}
            {label && (
              <span
                aria-hidden
                className="absolute left-1/2 top-1/2 max-w-[55%] -translate-x-1/2 -translate-y-1/2 truncate rounded-full bg-white/[0.06] px-[1.2em] py-[0.25em] text-ink-faint"
                style={{ fontSize: s.font }}
              >
                {label}
              </span>
            )}
          </div>
          {screen}
        </div>
      ) : (
        /* Tablet: aluminium rail → even bezel → screen */
        <div
          className="relative p-[2px] shadow-[0_26px_60px_-22px_rgba(0,0,0,0.9)]"
          style={{
            borderRadius: `calc(${s.r} * 1.6)`,
            background:
              "linear-gradient(155deg, rgba(255,255,255,0.46) 0%, rgba(255,255,255,0.10) 20%, rgba(255,255,255,0.04) 52%, rgba(255,255,255,0.16) 78%, rgba(255,255,255,0.34) 100%)",
          }}
        >
          <div
            className="relative bg-[#040407]"
            style={{
              borderRadius: `calc(${s.r} * 1.6 - 2px)`,
              padding: Math.round(s.w * 0.028),
            }}
          >
            {/* Camera, centred in the top bezel */}
            <span
              aria-hidden
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#121826]"
              style={{
                width: s.dot * 0.7,
                height: s.dot * 0.7,
                top: Math.round(s.w * 0.028) / 2 - (s.dot * 0.7) / 2,
              }}
            />
            <div className="overflow-hidden" style={{ borderRadius: `calc(${s.r} * 0.6)` }}>
              {screen}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

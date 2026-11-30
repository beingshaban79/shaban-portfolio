import {
  LayoutDashboard,
  MessagesSquare,
  PenTool,
  Rocket,
  Smartphone,
  Store,
  Wrench,
  Hammer,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { SpotlightCard } from "@/components/shared/spotlight-card";
import { ButtonLink } from "@/components/ui/button";

/**
 * What a client can hire me for, then how a project runs.
 *
 * Every offer is backed by named projects further up the page, so a reader can
 * check the claim against real screens rather than take it on trust. Edit the
 * two arrays below to change the copy; the layout needs no other changes.
 */

const services = [
  {
    icon: Smartphone,
    title: "New mobile app, idea to store",
    body: "iOS and Android apps in React Native and Expo: Figma to code, sign-in, payments and subscriptions, push notifications, and the release itself.",
    proof: ["PixLush", "Waykin", "While You Slept"],
  },
  {
    icon: Store,
    title: "App Store and Google Play launch",
    body: "Store listings, privacy answers, subscription rules and review rejections handled, so the build that's finished actually gets approved.",
    proof: ["PixLush", "Waykin", "Tapy Aman"],
  },
  {
    icon: Wrench,
    title: "Take over an existing app",
    body: "New features, bug fixes, upgrades and performance work on React Native codebases that are already live, without breaking what users rely on.",
    proof: ["Tapy Aman", "Lantis"],
  },
  {
    icon: LayoutDashboard,
    title: "Admin panel and API for your app",
    body: "The web side a mobile product needs: Laravel or Firebase back ends, databases and admin dashboards for orders, users and reports.",
    proof: ["AstaFood POS"],
  },
] as const;

const steps = [
  {
    icon: MessagesSquare,
    title: "Discovery",
    body: "A short call to pin down goals, users and must-haves. You get a clear scope and estimate.",
  },
  {
    icon: PenTool,
    title: "Prototype",
    body: "Clickable screens before code, so you can see the app and change direction cheaply.",
  },
  {
    icon: Hammer,
    title: "Build",
    body: "Regular test builds you can install on your own phone, so progress is something you can try.",
  },
  {
    icon: Rocket,
    title: "Launch and support",
    body: "Store submission and review taken care of, then fixes and new features after launch.",
  },
] as const;

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="Work with me"
        title="How I can"
        accent="help"
        description="For founders and teams who need a mobile app built, launched or looked after, plus the web side behind it."
      />

      {/* Offers */}
      <div className="grid gap-5 sm:grid-cols-2">
        {services.map(({ icon: Icon, title, body, proof }, i) => (
          <Reveal key={title} delay={i * 0.06}>
            <SpotlightCard className="flex h-full flex-col p-6 sm:p-7">
              <span className="mb-5 grid size-11 place-items-center rounded-xl border border-violet-bright/25 bg-violet-accent/10">
                <Icon className="size-5 text-[color-mix(in_oklab,var(--color-violet-bright)_85%,white)]" />
              </span>
              <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{body}</p>
              <div className="mt-5 flex flex-wrap items-center gap-1.5 pt-1">
                <span className="mr-1 text-xs text-ink-faint">See:</span>
                {proof.map((p) => (
                  <a
                    key={p}
                    href="#projects"
                    className="rounded-md border border-edge bg-white/[0.04] px-2 py-1 text-[0.6875rem] text-ink-muted transition-colors hover:border-white/20 hover:text-ink"
                  >
                    {p}
                  </a>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      {/* Process */}
      <div className="mt-20">
        <Reveal>
          <h3 className="mb-8 font-display text-xl font-semibold text-ink md:text-2xl">
            How a project runs
          </h3>
        </Reveal>
        <ol className="grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <li className="glass relative h-full rounded-panel p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl border border-edge bg-white/[0.04]">
                    <Icon className="size-4.5 text-ink-muted" />
                  </span>
                  <span className="font-display text-sm text-gradient">0{i + 1}</span>
                </div>
                <h4 className="font-display text-base font-semibold text-ink">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{body}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href="#contact" variant="gradient" size="lg">
              Start a project
            </ButtonLink>
            <span className="text-sm text-ink-muted">
              Tell me what you&apos;re building and I&apos;ll reply with next steps.
            </span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

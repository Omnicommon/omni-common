import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-client";
import { CtaPill } from "@/components/cta-pill";
import { FloatingCircles, type FloatingCircle } from "@/components/floating-bubbles";
import { Footer } from "@/components/footer";

/* ──────────────────────────────────────────────────────────────────────────────
   Metadata
   ────────────────────────────────────────────────────────────────────────── */

const PAGE_PATH = "/insights/ai-enablement/";
const PAGE_TITLE = "AI Enablement";
const PAGE_DESCRIPTION =
  "We help companies put AI tools to work efficiently, effectively and safely: smoother workflows, a supported team and room to grow.";
const OG_IMAGE = "/og-image.webp";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: `${PAGE_TITLE} — Omni Common`,
    description: PAGE_DESCRIPTION,
    type: "article",
    url: PAGE_PATH,
    siteName: "Omni Common",
    locale: "en_US",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: `${PAGE_TITLE} — Omni Common` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} — Omni Common`,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/* ──────────────────────────────────────────────────────────────────────────────
   Static content
   No statistics on this page: the product is new, so nothing here is a result
   claim. The before/after block is labelled as an illustrative example.
   ────────────────────────────────────────────────────────────────────────── */

const CONTACT_HREF = "/#lets-chat";

const HERO = {
  eyebrow: "AI Enablement",
  heading_line1: "AI Your Team",
  heading_line2: "Actually Uses",
  description_lead: "Your people are already experimenting with AI. Some of it helps. ",
  description_bold: "Most of it lives in one person's browser tab.",
  description_tail:
    " We set up the right tools, connect them to the systems you already run on and train your team, so the work gets faster without your data wandering off.",
  outcomes: "Smoother workflows. A supported team. Room to grow.",
  cta: { label: "Book an AI Enablement Call", href: CONTACT_HREF },
  trust: "Trusted by Professionals",
};

const PROBLEM = {
  heading: "Everyone on your team is using AI.",
  lines: [
    { lead: "Nobody ", muted: "is using it the same way.", tail: "" },
    { lead: "And ", muted: "(be honest)", tail: " nobody wrote down the rules." },
  ],
  resolution: "We fix that.",
};

const PILLARS = {
  eyebrow: "How we roll it out",
  heading: "Efficient. Effective. Safe.",
  description:
    "An AI rollout has to be all three. Skip one and it quietly stalls, or worse, it works and nobody can say where the data went.",
  items: [
    {
      icon: "clock" as const,
      badge: "bg-lime text-(--navy)",
      word: "Efficiently",
      title: "Start with the work, not the tools.",
      body: "We map where your team's hours actually go, then pick the few workflows worth automating first. No forty-page strategy deck. No new tool for every problem.",
    },
    {
      icon: "link" as const,
      badge: "bg-mint text-(--navy)",
      word: "Effectively",
      title: "Built into how you already work.",
      body: "AI gets connected to the systems you run on: your CRM, your store, your ad accounts, your project board. Then we train the people who'll use it.",
    },
    {
      icon: "shield" as const,
      badge: "bg-(--teal) text-white",
      word: "Safely",
      title: "Guardrails before horsepower.",
      body: "Clear rules for what data goes where, who can access what and which actions need a human's OK. Your team stays the expert. AI does the legwork.",
    },
  ],
};

const SERVICES = {
  eyebrow: "What we set up",
  heading_main: "A working system,",
  heading_accent: "not a slide deck.",
  description:
    "Every engagement ends with tools your team is using, written down clearly enough to survive a vacation or a new hire.",
  items: [
    {
      number: "01",
      badge: "bg-lime text-(--navy)",
      title: "Workflow & Tool Audit",
      body: "We sit with your team, map the real workflows and find where AI saves time, where it adds risk and where it isn't worth it yet.",
    },
    {
      number: "02",
      badge: "bg-mint text-(--navy)",
      title: "Connected AI Workspace",
      body: "Your AI tools wired into the software you already pay for, so answers come from your real data instead of a blank chat box.",
    },
    {
      number: "03",
      badge: "bg-(--teal) text-white",
      title: "Playbooks & Team Training",
      body: "Step-by-step guides, saved prompts and live sessions for each role. The cautious folks get comfortable. The power users stop freelancing.",
    },
    {
      number: "04",
      badge: "bg-(--navy) text-lime",
      title: "Guardrails & Handover",
      body: "Data rules, access permissions and human sign-off on anything that sends, spends or deletes. Then we hand you the keys, and stick around if you want us to.",
    },
  ],
};

const SHOWCASE = {
  eyebrow: "What changes",
  heading: "Same Monday. Different morning.",
  description:
    "The goal isn't to replace the person. It's to hand them back the hours they spend copying and pasting.",
  label: "Illustrative example",
  task: "The weekly performance report",
  before: {
    stage: "Before",
    footer: "Runs on: exports, spreadsheets and one person's memory",
  },
  after: {
    stage: "After",
    footer: "Runs on: the tools you already own, connected. A person still signs off.",
  },
};

const WHY = {
  eyebrow: "Why Omni Common",
  heading_main: "We're not AI theorists.",
  heading_accent: "We run our own agency on this.",
  items: [
    {
      title: "Built for ourselves first",
      body: "Our reporting, project management and day-to-day processes run on the same kind of setup we build for clients.",
    },
    {
      title: "We've hit the potholes",
      body: "Our first team-wide rollout slowed people down before it sped them up. We know which mistakes you get to skip.",
    },
    {
      title: "People stay in charge",
      body: "Your specialists keep their judgment. AI takes the busywork, and a person signs off on the things that matter.",
    },
  ],
};

/* Photos, names, roles and bios match the About page. */
const TEAM = {
  eyebrow: "Real people",
  heading_main: "Humans first.",
  heading_accent: "AI second.",
  description:
    "You'll work directly with the people who built this for our own team, not a chatbot and not a rotating cast of juniors.",
  link: { label: "Meet the full team", href: "/about/team/" },
  people: [
    {
      name: "Ryan Charles",
      role: "Co-Founder & CEO",
      image: "/images/ryan-charles.png",
      bio: "Former growth lead scaling DTC and B2B brands across paid and organic. Built Omni Common to fix the fragmented agency model.",
    },
    {
      name: "Daniel",
      role: "Co-Founder",
      image: "/images/team/member-04.png",
      bio: "Operator and strategist with deep roots in lifecycle marketing, data systems, and omni-channel execution.",
    },
  ],
};

const CLOSING = {
  eyebrow: "AI Enablement",
  heading_line1: "Let's put AI",
  heading_line2: "to work.",
  description:
    "Tell us where your team's time goes. We'll show you what's worth automating, what isn't and what a safe first step looks like.",
  cta: { label: "Let's Talk", href: CONTACT_HREF },
};

/* Decorative circles — same treatment as the other insights landing pages. */
const HERO_CIRCLES: FloatingCircle[] = [
  {
    color: "var(--mint)",
    className:
      "-left-6 top-[84px] size-16 md:-left-4 md:top-[15%] md:size-20 xl:left-[5.5%] xl:top-[17%] xl:size-[88px]",
  },
  {
    color: "var(--lime)",
    className:
      "hidden md:block md:-left-6 md:top-[50%] md:size-16 xl:left-[2%] xl:top-[49%] xl:size-[68px]",
  },
  {
    color: "var(--teal)",
    className:
      "left-[10%] bottom-7 size-9 md:left-[5%] md:bottom-auto md:top-[80%] md:size-11 xl:left-[11.5%] xl:top-[74%] xl:size-[58px]",
  },
  {
    color: "var(--lime)",
    className:
      "right-[12%] top-[78px] size-9 md:right-[5%] md:top-[12%] md:size-14 xl:right-[8.5%] xl:top-[13%] xl:size-[96px]",
  },
  {
    color: "var(--teal)",
    className:
      "hidden md:block md:-right-5 md:top-[36%] md:size-14 xl:right-[3.2%] xl:top-[38%] xl:size-[64px]",
  },
  {
    color: "var(--mint)",
    className:
      "-right-8 -bottom-8 size-24 md:-right-6 md:bottom-auto md:top-[64%] md:size-[88px] xl:right-[6%] xl:top-[62%] xl:size-[92px]",
  },
];

const CLOSING_CIRCLES: FloatingCircle[] = [
  {
    color: "var(--mint)",
    className:
      "-left-5 top-6 size-14 md:left-[3%] md:top-[12%] md:size-[72px] xl:left-[8.5%] xl:top-[14%] xl:size-[84px]",
  },
  {
    color: "var(--teal)",
    className:
      "hidden md:block md:left-[2%] md:top-[58%] md:size-11 xl:left-[5%] xl:top-[54%] xl:size-14",
  },
  {
    color: "var(--lime)",
    className:
      "right-[9%] top-8 size-8 md:right-[4%] md:top-[14%] md:size-[52px] xl:right-[9.5%] xl:top-[16%] xl:size-[72px]",
  },
  {
    color: "var(--mint)",
    className:
      "-right-7 -bottom-7 size-20 md:right-[3%] md:bottom-auto md:top-[62%] md:size-20 xl:right-[14%] xl:top-[58%] xl:size-[88px]",
  },
];

/* ──────────────────────────────────────────────────────────────────────────────
   Reusable blocks
   ────────────────────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1] as const;

/** Scroll-reveal props shared by every block (matches the other insights pages). */
function reveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 0.8, delay, ease: EASE },
  };
}

const EYEBROW = "font-ui text-xs font-semibold uppercase leading-4 tracking-[0.16em]";
const SECTION_X = "site-container px-6 md:px-12 lg:px-24";
const PROBLEM_LINE =
  "font-heading text-[clamp(1.625rem,4.3vw,41px)] font-bold leading-[1.12] tracking-[-0.023em]";
const SECTION_HEADING =
  "font-heading font-extrabold leading-[1.08] tracking-tight text-foreground";
const LEAD =
  "font-body text-base leading-[1.6] text-(--foreground-muted) md:text-[17px] md:leading-[26px]";

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--lime)" aria-hidden="true">
      <path d="M12 2.5l2.9 6.6 7.1.7-5.4 4.9 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.8l7.1-.7L12 2.5z" />
    </svg>
  );
}

function PillarIcon({ name }: { name: "clock" | "link" | "shield" }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "clock") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }
  if (name === "link") {
    return (
      <svg {...common}>
        <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
        <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M12 3l7 3v5c0 4.6-2.9 8.3-7 10-4.1-1.7-7-5.4-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function WorkflowCard({
  variant,
  stage,
  footer,
  children,
}: {
  variant: "before" | "after";
  stage: string;
  footer: string;
  children: React.ReactNode;
}) {
  const dark = variant === "after";
  return (
    <motion.article
      className={`flex flex-col gap-5 rounded-[20px] p-6 sm:p-7 lg:p-9 ${
        dark ? "bg-(--navy)" : "border border-(--border) bg-white"
      }`}
      {...reveal(dark ? 0.1 : 0)}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h3 className={`${EYEBROW} ${dark ? "text-lime" : "text-(--foreground-subtle)"}`}>
          {stage}
        </h3>
        <p
          className={`font-body text-[13px] leading-4 ${
            dark ? "text-mint" : "text-(--foreground-subtle)"
          }`}
        >
          {SHOWCASE.label}
        </p>
      </div>
      <div className={`rounded-[14px] px-[18px] py-3.5 ${dark ? "bg-white/8" : "bg-(--surface)"}`}>
        <p
          className={`font-body text-[15px] leading-[1.35] font-semibold ${
            dark ? "text-white/85" : "text-(--foreground-secondary)"
          }`}
        >
          {SHOWCASE.task}
        </p>
      </div>
      <p
        className={`font-body text-[15px] leading-6 ${
          dark ? "text-white/75" : "text-(--foreground-muted)"
        }`}
      >
        {children}
      </p>
      <p
        className={`mt-auto font-body text-[13px] leading-[1.35] ${
          dark ? "text-white/55" : "text-(--foreground-subtle)"
        }`}
      >
        {footer}
      </p>
    </motion.article>
  );
}

/* ──────────────────────────────────────────────────────────────────────────────
   Page
   ────────────────────────────────────────────────────────────────────────── */

export default function AiEnablementPage() {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section data-theme="dark" className="relative overflow-hidden bg-(--navy)">
        <FloatingCircles circles={HERO_CIRCLES} />

        <div
          className={`${SECTION_X} relative z-10 flex flex-col items-center pt-40 pb-24 text-center md:pt-44 md:pb-28 lg:pt-[178px] lg:pb-[120px]`}
        >
          <motion.p className={`${EYEBROW} text-lime`} {...reveal()}>
            {HERO.eyebrow}
          </motion.p>

          <motion.h1
            className="mt-6 font-heading text-[clamp(2.5rem,10vw,82px)] font-extrabold leading-[0.98] tracking-tight text-white/95 md:mt-7"
            {...reveal(0.08)}
          >
            {HERO.heading_line1}
            <br />
            <span className="text-lime">{HERO.heading_line2}</span>
          </motion.h1>

          <motion.div className="mt-6 flex flex-col items-center gap-2 md:mt-7" {...reveal(0.16)}>
            <p className="max-w-[640px] font-body text-base leading-[1.6] text-white/75 md:text-[17px] md:leading-[26px]">
              {HERO.description_lead}
              <span className="font-bold">{HERO.description_bold}</span>
              {HERO.description_tail}
            </p>
            <p className="max-w-[640px] font-body text-base leading-[1.4] font-bold text-white md:text-[17px]">
              {HERO.outcomes}
            </p>
          </motion.div>

          <motion.div
            className="mt-9 flex flex-col items-center gap-6 sm:flex-row sm:gap-7 md:mt-10"
            {...reveal(0.24)}
          >
            <CtaPill href={HERO.cta.href} label={HERO.cta.label} />
            <div className="flex flex-col items-center gap-1 sm:items-start">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p className="font-body text-[13px] leading-4 text-white/75">{HERO.trust}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Problem ──────────────────────────────────────────────────────── */}
      <section className="bg-background">
        <div
          className={`${SECTION_X} flex flex-col items-center gap-4 pt-24 pb-20 text-center md:gap-[18px] md:pt-32 md:pb-24 lg:pt-[150px] lg:pb-[110px]`}
        >
          <motion.h2 className={`${PROBLEM_LINE} text-foreground`} {...reveal()}>
            {PROBLEM.heading}
          </motion.h2>
          {PROBLEM.lines.map((line, i) => (
            <motion.p
              key={line.muted}
              className={`${PROBLEM_LINE} text-foreground`}
              {...reveal(0.08 * (i + 1))}
            >
              {line.lead}
              <span className="text-(--foreground-subtle)">{line.muted}</span>
              {line.tail}
            </motion.p>
          ))}
          <motion.p className={`${PROBLEM_LINE} text-(--teal)`} {...reveal(0.24)}>
            {PROBLEM.resolution}
          </motion.p>
        </div>
      </section>

      {/* ── Three pillars: efficiently, effectively, safely ──────────────── */}
      <section className="bg-cream">
        <div
          className={`${SECTION_X} flex flex-col items-center gap-10 pt-20 pb-20 md:gap-14 md:pt-24 md:pb-28 lg:pt-[110px] lg:pb-[120px]`}
        >
          <motion.div className="flex flex-col items-center gap-4 text-center" {...reveal()}>
            <p className={`${EYEBROW} text-(--teal)`}>{PILLARS.eyebrow}</p>
            <h2 className={`${SECTION_HEADING} max-w-[860px] text-[clamp(2.125rem,6vw,52px)]`}>
              {PILLARS.heading}
            </h2>
            <p className={`${LEAD} max-w-[620px]`}>{PILLARS.description}</p>
          </motion.div>

          <ul className="grid w-full gap-5 md:grid-cols-3 lg:gap-6">
            {PILLARS.items.map((item, i) => (
              <motion.li
                key={item.word}
                className="flex flex-col gap-4 rounded-[20px] border border-(--border) bg-white p-6 sm:p-7 lg:p-8"
                {...reveal(i * 0.06)}
              >
                <span
                  className={`flex size-11 items-center justify-center rounded-full ${item.badge}`}
                >
                  <PillarIcon name={item.icon} />
                </span>
                <p className={`${EYEBROW} mt-1 text-(--teal)`}>{item.word}</p>
                <h3 className="font-heading text-xl leading-[1.25] font-bold tracking-[-0.01em] text-foreground lg:text-2xl">
                  {item.title}
                </h3>
                <p className="font-body text-base leading-6 text-(--foreground-muted)">
                  {item.body}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── What we set up 01–04 ─────────────────────────────────────────── */}
      <section className="bg-background">
        <div
          className={`${SECTION_X} grid gap-12 py-20 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-[120px] xl:grid-cols-[400px_minmax(0,1fr)] xl:gap-24`}
        >
          <motion.div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start" {...reveal()}>
            <p className={`${EYEBROW} text-(--teal)`}>{SERVICES.eyebrow}</p>
            <h2 className={`${SECTION_HEADING} text-[clamp(2.125rem,4.6vw,52px)]`}>
              {SERVICES.heading_main}{" "}
              <span className="text-(--teal)">{SERVICES.heading_accent}</span>
            </h2>
            <p className={`${LEAD} max-w-[560px]`}>{SERVICES.description}</p>
          </motion.div>

          <ol className="flex flex-col border-t border-(--border)">
            {SERVICES.items.map((item, i) => (
              <motion.li
                key={item.number}
                className="flex gap-5 border-b border-(--border) py-6 md:gap-8 md:py-7"
                {...reveal(i * 0.05)}
              >
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full font-ui text-[15px] font-semibold ${item.badge}`}
                  aria-hidden="true"
                >
                  {item.number}
                </span>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <h3 className="font-heading text-xl leading-[1.25] font-bold tracking-[-0.01em] text-foreground md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="font-body text-base leading-6 text-(--foreground-muted)">
                    {item.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Before / after (illustrative) ────────────────────────────────── */}
      <section className="bg-cream">
        <div
          className={`${SECTION_X} flex flex-col items-center gap-10 pt-20 pb-20 md:gap-14 md:pt-24 md:pb-28 lg:pt-[110px] lg:pb-[120px]`}
        >
          <motion.div className="flex flex-col items-center gap-4 text-center" {...reveal()}>
            <p className={`${EYEBROW} text-(--teal)`}>{SHOWCASE.eyebrow}</p>
            <h2 className={`${SECTION_HEADING} max-w-[860px] text-[clamp(2.125rem,6vw,52px)]`}>
              {SHOWCASE.heading}
            </h2>
            <p className={`${LEAD} max-w-[620px]`}>{SHOWCASE.description}</p>
          </motion.div>

          <div className="grid w-full gap-5 md:grid-cols-2 lg:gap-8">
            <WorkflowCard
              variant="before"
              stage={SHOWCASE.before.stage}
              footer={SHOWCASE.before.footer}
            >
              Someone exports from a handful of dashboards, pastes it all into a spreadsheet, fixes
              the formulas, writes the summary and{" "}
              <span className="font-bold text-foreground">hopes the numbers match</span>. It goes
              out Tuesday. Probably.
            </WorkflowCard>
            <WorkflowCard
              variant="after"
              stage={SHOWCASE.after.stage}
              footer={SHOWCASE.after.footer}
            >
              The report drafts itself from live data before anyone logs on.{" "}
              <span className="font-bold text-lime">Your analyst</span> checks the numbers, adds
              the judgment call and hits send. The rest of the morning goes to work that needed a
              person.
            </WorkflowCard>
          </div>
        </div>
      </section>

      {/* ── Why Omni Common ──────────────────────────────────────────────── */}
      <section data-theme="dark-teal" className="bg-(--teal)">
        <div className={`${SECTION_X} flex flex-col gap-10 py-20 md:gap-14 md:py-24`}>
          <motion.div
            className="flex flex-col-reverse gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
            {...reveal()}
          >
            <h2 className="max-w-[760px] font-heading text-[clamp(1.75rem,4.3vw,41px)] leading-[1.12] font-bold tracking-[-0.023em] text-white">
              {WHY.heading_main} <span className="text-mint sm:block">{WHY.heading_accent}</span>
            </h2>
            <p className={`${EYEBROW} shrink-0 text-lime`}>{WHY.eyebrow}</p>
          </motion.div>

          <ul className="grid gap-x-10 gap-y-9 border-t border-white/20 pt-9 md:grid-cols-3">
            {WHY.items.map((item, i) => (
              <motion.li key={item.title} className="flex flex-col gap-2.5" {...reveal(i * 0.06)}>
                <h3
                  className={`font-heading text-2xl leading-[1.2] font-bold tracking-[-0.01em] ${
                    i === 0 ? "text-lime" : "text-white"
                  }`}
                >
                  {item.title}
                </h3>
                <p className="max-w-[340px] font-body text-[15px] leading-[1.5] text-white/80 md:text-base md:leading-6">
                  {item.body}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Who you'll work with ─────────────────────────────────────────── */}
      <section className="bg-background">
        <div
          className={`${SECTION_X} grid gap-12 py-20 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 lg:py-[120px] xl:grid-cols-[400px_minmax(0,1fr)] xl:gap-24`}
        >
          <motion.div className="flex flex-col items-start gap-5" {...reveal()}>
            <p className={`${EYEBROW} text-(--teal)`}>{TEAM.eyebrow}</p>
            <h2 className={`${SECTION_HEADING} text-[clamp(2.125rem,4.6vw,52px)]`}>
              {TEAM.heading_main} <span className="text-(--teal)">{TEAM.heading_accent}</span>
            </h2>
            <p className={`${LEAD} max-w-[560px]`}>{TEAM.description}</p>
            <Link
              href={TEAM.link.href}
              className="mt-1 inline-flex items-center gap-2 font-ui text-sm font-semibold text-(--teal) underline decoration-(--teal)/30 underline-offset-4 transition-colors duration-300 hover:decoration-(--teal)"
            >
              {TEAM.link.label}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </Link>
          </motion.div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:gap-6">
            {TEAM.people.map((person, i) => (
              <motion.li
                key={person.name}
                className="flex flex-col gap-4 rounded-[20px] border border-(--border) bg-white p-6 sm:p-7"
                {...reveal(i * 0.08)}
              >
                <Image
                  src={person.image}
                  alt={`${person.name}, ${person.role} at Omni Common`}
                  width={120}
                  height={120}
                  className="size-[120px] rounded-full object-cover"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading text-xl leading-[1.25] font-bold tracking-[-0.01em] text-foreground md:text-2xl">
                    {person.name}
                  </h3>
                  <p className={`${EYEBROW} text-(--teal)`}>{person.role}</p>
                </div>
                <p className="font-body text-[15px] leading-6 text-(--foreground-muted)">
                  {person.bio}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Closing CTA ──────────────────────────────────────────────────── */}
      <section data-theme="dark" className="relative overflow-hidden bg-(--navy)">
        <FloatingCircles circles={CLOSING_CIRCLES} />

        <div
          className={`${SECTION_X} relative z-10 flex flex-col items-center gap-6 py-28 text-center md:py-[130px]`}
        >
          <motion.p className={`${EYEBROW} text-lime`} {...reveal()}>
            {CLOSING.eyebrow}
          </motion.p>
          <motion.h2
            className="font-heading text-[clamp(2.5rem,8.6vw,72px)] leading-none font-extrabold tracking-tight text-white"
            {...reveal(0.08)}
          >
            {CLOSING.heading_line1}
            <br />
            {CLOSING.heading_line2}
          </motion.h2>
          <motion.p
            className="max-w-[560px] font-body text-base leading-[1.6] text-white/75 md:text-[17px] md:leading-[26px]"
            {...reveal(0.16)}
          >
            {CLOSING.description}
          </motion.p>
          <motion.div className="mt-3" {...reveal(0.24)}>
            <CtaPill href={CLOSING.cta.href} label={CLOSING.cta.label} />
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

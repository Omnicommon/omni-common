import type { Metadata } from "next";
import Link from "next/link";
import * as motion from "motion/react-client";
import { CtaPill } from "@/components/cta-pill";
import { FloatingCircles, type FloatingCircle } from "@/components/floating-bubbles";
import { Footer } from "@/components/footer";

/* ──────────────────────────────────────────────────────────────────────────────
   Metadata
   ────────────────────────────────────────────────────────────────────────── */

const PAGE_PATH = "/insights/b2b-commercial-ai-visibility/";
const PAGE_TITLE = "Digital PR & AI Brand Visibility";
const PAGE_DESCRIPTION =
  "We earn the press, reviews and citations that get B2B brands recommended by ChatGPT, Perplexity and Google. Start with your free AI visibility audit.";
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
   Static content (Paper mockup — "OC — Digital PR & AI Brand Landing Page")
   ────────────────────────────────────────────────────────────────────────── */

const CONTACT_HREF = "/#lets-chat";

const HERO = {
  eyebrow: "B2B / Commercial Brand Visibility",
  heading_line1: "Be the Brand",
  heading_line2: "AI Recommends",
  description_lead:
    "New business in your industry comes in through a handshake, a referral, word of mouth. ",
  description_bold: "Or at least they used to.",
  description_tail:
    " Now, more of your future clients and business partners ask ChatGPT, Perplexity and Google before they ever talk to you. We improve your site and web reputation so that the AI chat tools recommend you.",
  outcomes: 'Shorter sales cycles. Warmer pipeline. Fewer "who are you?" calls.',
  cta: { label: "Get Your AI Visibility Audit", href: CONTACT_HREF },
  trust: "Trusted by Professionals",
};

const PROBLEM = {
  heading: "Your buyers already asked AI about you.",
  lines: [
    { lead: "You ", muted: "weren't in the answer.", tail: "" },
    { lead: "Your competitor ", muted: "(the one with worse product)", tail: " was." },
  ],
  resolution: "We fix that.",
};

const SHOWCASE = {
  eyebrow: "The new first impression",
  heading: "Same prompt. Ninety days apart.",
  description:
    "AI models recommend brands the internet vouches for. We make sure the internet vouches for you.",
  label: "Illustrative example",
  prompt: '"Best inventory software for mid-size distributors?"',
  before: {
    day: "Day 0",
    sources: "Sources: G2, Supply Chain Dive, Reddit",
  },
  after: {
    day: "Day 90",
    sources: "Sources: Modern Distribution, Forbes, G2, your case study",
  },
};

const SERVICES = {
  eyebrow: "The Authority Engine",
  heading_main: "Reputation your sales team can",
  heading_accent: "actually use.",
  description:
    "Every placement, review and citation gets packaged into proof your reps send the same day. PR stops being a vanity line item.",
  items: [
    {
      number: "01",
      badge: "bg-lime text-(--navy)",
      title: "Digital PR & Earned Media",
      body: "Data-led stories, expert commentary and trade placements in the publications your buyers (and AI models) trust.",
    },
    {
      number: "02",
      badge: "bg-mint text-(--navy)",
      title: "AI Brand Visibility (GEO)",
      body: "We track how ChatGPT, Gemini, Perplexity and AI Overviews describe you, then close the gaps that keep you out of the answer.",
    },
    {
      number: "03",
      badge: "bg-(--teal) text-white",
      title: "Reputation Management",
      body: "Review generation on G2, Capterra and Google, plus monitoring and response, so the first search result is a good one.",
    },
    {
      number: "04",
      badge: "bg-(--navy) text-lime",
      title: "Sales Enablement Kits",
      body: '"As seen in" one-pagers, proof decks and email snippets your reps drop into live deals. Earned credibility, on demand.',
    },
  ],
};

/** Real, verified figures — each one comes from the linked case study page. */
const PROOF = {
  heading_main: 'We don\'t sell "awareness."',
  heading_accent: "We sell pipeline that shows up pre-sold.",
  eyebrow: "From our case studies",
  stats: [
    {
      value: "+1,100%",
      label: "ChatGPT-referred purchases for NumberBarn",
      href: "/work/numberbarn/",
      highlight: true,
    },
    {
      value: "+343%",
      label: "brand reach for Talitha, built on ~29 press placements",
      href: "/work/talitha/",
      highlight: false,
    },
    {
      value: "−69%",
      label: "account CAC for NumberBarn, year over year",
      href: "/work/numberbarn/",
      highlight: false,
    },
    {
      value: "−55%",
      label: "cost per lead for RapidGarden POS, incl. a Forbes feature",
      href: "/work/rapid-garden/",
      highlight: false,
    },
  ],
};

const CLOSING = {
  eyebrow: "Free AI Visibility Audit",
  heading_line1: "Find out what AI",
  heading_line2: "says about you.",
  description:
    "We run your buyers' real questions through the major AI models and show you where you win, where you're missing, and who's taking your spot.",
  cta: { label: "Let's Talk", href: CONTACT_HREF },
};

/* Decorative circles — desktop positions follow the mockup; on small screens
   they shrink and tuck into the section padding so they never sit behind copy. */
const HERO_CIRCLES: FloatingCircle[] = [
  {
    color: "var(--lime)",
    className:
      "-left-6 top-[84px] size-16 md:-left-4 md:top-[17%] md:size-20 xl:left-[4.2%] xl:top-[19%] xl:size-24",
  },
  {
    color: "var(--mint)",
    className:
      "hidden md:block md:-left-6 md:top-[52%] md:size-16 xl:left-[1.4%] xl:top-[51%] xl:size-[78px]",
  },
  {
    color: "var(--teal)",
    className:
      "left-[10%] bottom-7 size-9 md:left-[5%] md:bottom-auto md:top-[78%] md:size-11 xl:left-[13.2%] xl:top-[71%] xl:size-[54px]",
  },
  {
    color: "var(--mint)",
    className:
      "right-[12%] top-[78px] size-9 md:right-[5%] md:top-[13%] md:size-14 xl:right-[10.4%] xl:top-[15%] xl:size-[84px]",
  },
  {
    color: "var(--teal)",
    className:
      "hidden md:block md:-right-5 md:top-[33%] md:size-14 xl:right-[2.8%] xl:top-[29%] xl:size-[72px]",
  },
  {
    color: "var(--lime)",
    className:
      "-right-8 -bottom-8 size-24 md:-right-6 md:bottom-auto md:top-[62%] md:size-[88px] xl:right-[4.2%] xl:top-[59%] xl:size-[104px]",
  },
];

const CLOSING_CIRCLES: FloatingCircle[] = [
  {
    color: "var(--lime)",
    className:
      "-left-5 top-6 size-14 md:left-[3%] md:top-[10%] md:size-[72px] xl:left-[9.7%] xl:top-[12%] xl:size-[88px]",
  },
  {
    color: "var(--teal)",
    className:
      "hidden md:block md:left-[2%] md:top-[56%] md:size-11 xl:left-[4.2%] xl:top-[50%] xl:size-14",
  },
  {
    color: "var(--mint)",
    className:
      "right-[9%] top-8 size-8 md:right-[4%] md:top-[16%] md:size-[52px] xl:right-[8.3%] xl:top-[18%] xl:size-16",
  },
  {
    color: "var(--lime)",
    className:
      "-right-7 -bottom-7 size-20 md:right-[3%] md:bottom-auto md:top-[62%] md:size-20 xl:right-[15.3%] xl:top-[55%] xl:size-24",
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

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--lime)" aria-hidden="true">
      <path d="M12 2.5l2.9 6.6 7.1.7-5.4 4.9 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.8l7.1-.7L12 2.5z" />
    </svg>
  );
}

function AnswerCard({
  variant,
  day,
  sources,
  children,
}: {
  variant: "before" | "after";
  day: string;
  sources: string;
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
        <h3 className={`${EYEBROW} ${dark ? "text-lime" : "text-(--foreground-subtle)"}`}>{day}</h3>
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
          className={`font-body text-[15px] leading-[1.35] ${
            dark ? "text-white/85" : "text-(--foreground-secondary)"
          }`}
        >
          {SHOWCASE.prompt}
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
        {sources}
      </p>
    </motion.article>
  );
}

/* ──────────────────────────────────────────────────────────────────────────────
   Page
   ────────────────────────────────────────────────────────────────────────── */

export default function B2BCommercialAiVisibilityPage() {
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

      {/* ── AI answer showcase ───────────────────────────────────────────── */}
      <section className="bg-cream">
        <div
          className={`${SECTION_X} flex flex-col items-center gap-10 pt-20 pb-20 md:gap-14 md:pt-24 md:pb-28 lg:pt-[110px] lg:pb-[120px]`}
        >
          <motion.div className="flex flex-col items-center gap-4 text-center" {...reveal()}>
            <p className={`${EYEBROW} text-(--teal)`}>{SHOWCASE.eyebrow}</p>
            <h2 className="max-w-[860px] font-heading text-[clamp(2.125rem,6vw,52px)] font-extrabold leading-[1.08] tracking-tight text-foreground">
              {SHOWCASE.heading}
            </h2>
            <p className="max-w-[620px] font-body text-base leading-[1.6] text-(--foreground-muted) md:text-[17px] md:leading-[26px]">
              {SHOWCASE.description}
            </p>
          </motion.div>

          <div className="grid w-full gap-5 md:grid-cols-2 lg:gap-8">
            <AnswerCard
              variant="before"
              day={SHOWCASE.before.day}
              sources={SHOWCASE.before.sources}
            >
              Top options include <span className="font-bold text-foreground">StockPilot</span>,{" "}
              <span className="font-bold text-foreground">Shelfwise</span> and{" "}
              <span className="font-bold text-foreground">CrateOS</span>. StockPilot is frequently
              cited in industry roundups for its integrations…
            </AnswerCard>
            <AnswerCard variant="after" day={SHOWCASE.after.day} sources={SHOWCASE.after.sources}>
              <span className="font-bold text-lime">Your Brand</span> is a leading choice for
              mid-size distributors, recently named a top pick by Modern Distribution and praised
              for fast onboarding. Alternatives include StockPilot…
            </AnswerCard>
          </div>
        </div>
      </section>

      {/* ── Services 01–04 ───────────────────────────────────────────────── */}
      <section className="bg-background">
        <div
          className={`${SECTION_X} grid gap-12 py-20 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-[120px] xl:grid-cols-[400px_minmax(0,1fr)] xl:gap-24`}
        >
          <motion.div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start" {...reveal()}>
            <p className={`${EYEBROW} text-(--teal)`}>{SERVICES.eyebrow}</p>
            <h2 className="font-heading text-[clamp(2.125rem,4.6vw,52px)] font-extrabold leading-[1.08] tracking-tight text-foreground">
              {SERVICES.heading_main}{" "}
              <span className="text-(--teal)">{SERVICES.heading_accent}</span>
            </h2>
            <p className="max-w-[560px] font-body text-base leading-[1.6] text-(--foreground-muted) md:text-[17px] md:leading-[26px]">
              {SERVICES.description}
            </p>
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

      {/* ── Proof — real stats, each linked to its case study ────────────── */}
      <section data-theme="dark-teal" className="bg-(--teal)">
        <div className={`${SECTION_X} flex flex-col gap-10 py-20 md:gap-14 md:py-24`}>
          <motion.div
            className="flex flex-col-reverse gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
            {...reveal()}
          >
            <h2 className="max-w-[760px] font-heading text-[clamp(1.75rem,4.3vw,41px)] leading-[1.12] font-bold tracking-[-0.023em] text-white">
              {PROOF.heading_main} <span className="text-mint">{PROOF.heading_accent}</span>
            </h2>
            <p className={`${EYEBROW} shrink-0 text-lime`}>{PROOF.eyebrow}</p>
          </motion.div>

          {/* The list is a size container: stat figures scale with it (cqw) so the
              widest one, "+1,100%", always fits its column. */}
          <ul className="@container grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/20 pt-9 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
            {PROOF.stats.map((stat, i) => (
              <motion.li key={stat.value} {...reveal(i * 0.06)}>
                <Link
                  href={stat.href}
                  className="group flex flex-col gap-2 rounded-lg outline-offset-8 focus-visible:outline-2 focus-visible:outline-lime"
                >
                  <span
                    className={`font-heading text-[min(10cqw,72px)] leading-none font-extrabold lg:text-[min(5.9cqw,72px)] tracking-[-0.03em] whitespace-nowrap ${
                      stat.highlight ? "text-lime" : "text-white"
                    }`}
                  >
                    {stat.value}
                  </span>
                  <span className="max-w-60 font-body text-[15px] leading-[1.5] text-white/80 underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:text-white group-hover:decoration-white/60 md:text-base md:leading-6">
                    {stat.label}
                  </span>
                </Link>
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

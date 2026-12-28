import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-client";
import { CommunityRequestForm } from "@/components/community-request-form";
import { CtaPill } from "@/components/cta-pill";
import { FloatingCircles, type FloatingCircle } from "@/components/floating-bubbles";
import { Footer } from "@/components/footer";

/* ──────────────────────────────────────────────────────────────────────────────
   Metadata
   ────────────────────────────────────────────────────────────────────────── */

const PAGE_PATH = "/community/";
const PAGE_TITLE = "AI & Business Growth Community";
const PAGE_DESCRIPTION =
  "A private Slack community for business owners, CMOs and marketing leaders working out what AI changes about growth. Free, invite-only and every request is read by a person.";
const OG_IMAGE = "/og-image.webp";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: `${PAGE_TITLE} — Omni Common`,
    description: PAGE_DESCRIPTION,
    type: "website",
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
   The community is new, so there are no member counts, testimonials or logos
   on this page. The discussion topics are labelled as examples. Never add a
   Slack invite link here: invites are emailed one by one after a person
   approves the request.
   ────────────────────────────────────────────────────────────────────────── */

const FORM_ANCHOR = "request-invite";
const FORM_HREF = `#${FORM_ANCHOR}`;

const HERO = {
  eyebrow: "AI & Business Growth · Private Slack Community",
  heading_line1: "Compare notes on AI",
  heading_line2: "with your peers.",
  description:
    "A private Slack group for business owners, CMOs and marketing leaders working out what AI really changes about growth.",
  facts: "Free. Invite-only. Ryan or Daniel reads every request.",
  cta: { label: "Request an Invite", href: FORM_HREF },
};

/* Photos, names, roles and bios match the About page. */
const HOSTS = {
  eyebrow: "Your hosts",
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
  team: {
    label: "From the team at Omni Common.",
    link: { label: "Meet the full team", href: "/about/team/" },
    /* Decorative strip: a few of the faces from the team page. */
    faces: [
      "/images/team/Abby.webp",
      "/images/team/Joel.webp",
      "/images/team/Maria.webp",
      "/images/team/Max.webp",
      "/images/team/Ale.webp",
    ],
  },
};

const AUDIENCE = {
  eyebrow: "Who it's for",
  heading: "For the people who make the call.",
  description:
    "If the AI decisions land on your desk, and the results do too, this is your room.",
  items: [
    {
      badge: "bg-lime text-(--navy)",
      title: "Business owners",
      body: "You're deciding where AI fits in the business, what to spend on it and what to leave alone.",
    },
    {
      badge: "bg-mint text-(--navy)",
      title: "CMOs",
      body: "You own the growth number and need to know what AI changes about how you hit it.",
    },
    {
      badge: "bg-(--teal) text-white",
      title: "Marketing leaders",
      body: "VPs, directors and heads of growth turning scattered AI experiments into how the team actually works.",
    },
  ],
  not_for_lead: "Probably not for you: ",
  not_for: "if you're mainly here to sell to the other members.",
};

const BENEFITS = {
  eyebrow: "What members get",
  heading_main: "A smaller room.",
  heading_accent: "Better answers.",
  description:
    "It's free, it's private and there's no course to finish. Just a Slack group of people working through the same questions you are.",
  items: [
    {
      number: "01",
      badge: "bg-lime text-(--navy)",
      title: "Peers, not an audience",
      body: "Every member is approved by a person on our team, so you're talking with owners and marketing leaders, not a crowd.",
    },
    {
      number: "02",
      badge: "bg-mint text-(--navy)",
      title: "A place to ask what's working",
      body: "Which tools people kept, which ones they cancelled and what it took to get a team on board.",
    },
    {
      number: "03",
      badge: "bg-(--teal) text-white",
      title: "Prompts to get things moving",
      body: "Our team posts regular conversation starters, so there's a thread worth reading even on a busy week.",
    },
    {
      number: "04",
      badge: "bg-(--navy) text-lime",
      title: "Our own notes, shared",
      body: "We run our agency on AI. We'll share what we're testing, including the parts that didn't work.",
    },
  ],
};

const TOPICS = {
  eyebrow: "Example topics",
  heading_main: "The kind of thing",
  heading_accent: "we'll get into.",
  items: [
    "Which AI tools earned a permanent spot in your stack, and which got cancelled?",
    "How are you showing up when buyers ask ChatGPT instead of Google?",
    "What's in your team's AI policy, and does anyone follow it?",
    "Where has AI saved real hours: reporting, content or ops?",
    "What do you still insist a person does?",
    "How do you budget for AI when the tools change every quarter?",
  ],
  note: "Examples only. Members set the agenda.",
};

const REQUEST = {
  eyebrow: "Request an invite",
  heading: "Tell us a bit about you.",
  description: "It takes about two minutes. Nothing is approved automatically.",
  steps: [
    {
      title: "You send a request",
      body: "Who you are, where you work and what you're trying to solve with AI right now.",
    },
    {
      title: "A person reads it",
      body: "Ryan or Daniel reviews every request personally.",
    },
    {
      title: "If it's a fit, we email your invite",
      body: "It goes to the work email you give us.",
    },
  ],
  footnote: "We review every request personally and will email an invite if it's a fit.",
};

const RULES = {
  eyebrow: "Ground rules",
  heading_main: "Short list.",
  heading_accent: "We mean it.",
  items: [
    {
      title: "No cold pitching",
      body: "Not in channels and not in DMs. If someone asks for a recommendation, answer. Otherwise leave the sales deck at home.",
    },
    {
      title: "What's shared here stays here",
      body: "People talk openly about their business. Don't screenshot it, forward it or repeat it outside the group.",
    },
    {
      title: "See something off? Tell us",
      body: "Message our team and we'll handle it. Breaking these rules costs you your seat.",
    },
  ],
  cta: { label: "Request an Invite", href: FORM_HREF },
};

/* Decorative circles — same treatment as the other landing pages, kept to the
   edges and behind the host cards so they never sit on the copy. */
const HERO_CIRCLES: FloatingCircle[] = [
  {
    color: "var(--mint)",
    className: "-right-7 top-[76px] size-16 lg:right-[2.5%] lg:top-[13%] lg:size-20",
  },
  {
    color: "var(--lime)",
    className: "hidden lg:block lg:left-[50.5%] lg:top-[62%] lg:size-[76px]",
  },
  {
    color: "var(--teal)",
    className: "-left-6 -bottom-6 size-20 lg:left-[1.5%] lg:bottom-[7%] lg:size-14",
  },
  {
    color: "var(--teal)",
    className: "hidden lg:block lg:left-[47%] lg:top-[15%] lg:size-10",
  },
  {
    color: "var(--lime)",
    className: "hidden lg:block lg:-right-5 lg:top-[52%] lg:size-14",
  },
];

/* ──────────────────────────────────────────────────────────────────────────────
   Reusable blocks
   ────────────────────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1] as const;

/** Scroll-reveal props shared by every block (matches the other landing pages). */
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
const SECTION_HEADING =
  "font-heading font-extrabold leading-[1.08] tracking-tight text-foreground";
const LEAD =
  "font-body text-base leading-[1.6] text-(--foreground-muted) md:text-[17px] md:leading-[26px]";

/* ──────────────────────────────────────────────────────────────────────────────
   Page
   ────────────────────────────────────────────────────────────────────────── */

export default function CommunityPage() {
  return (
    <main>
      {/* ── Hero: the pitch, with the two hosts beside it ─────────────────── */}
      <section data-theme="dark" className="relative overflow-hidden bg-(--navy)">
        <FloatingCircles circles={HERO_CIRCLES} />

        {/* One column on small screens (copy, hosts, button, team). From lg the
            two wrappers below become the left and right columns. */}
        <div
          className={`${SECTION_X} relative z-10 flex flex-col gap-8 pt-32 pb-20 md:pt-40 md:pb-24 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-14 xl:grid-cols-[minmax(0,1fr)_540px] lg:pt-[170px] lg:pb-[120px] xl:gap-20`}
        >
          <div className="contents lg:flex lg:flex-col lg:gap-9">
            <div className="order-1 flex flex-col lg:order-none">
              <motion.p className={`${EYEBROW} text-lime`} {...reveal()}>
                {HERO.eyebrow}
              </motion.p>

              <motion.h1
                className="mt-5 font-heading text-[clamp(2.5rem,10.5vw,4.5rem)] font-extrabold leading-[0.98] tracking-tight text-white/95 md:mt-6 lg:text-[clamp(2.75rem,4.3vw,3.875rem)]"
                {...reveal(0.08)}
              >
                {HERO.heading_line1}{" "}
                <span className="block text-lime">{HERO.heading_line2}</span>
              </motion.h1>

              <motion.div className="mt-6 flex flex-col gap-2 md:mt-7" {...reveal(0.16)}>
                <p className="max-w-[560px] font-body text-base leading-[1.6] text-white/75 md:text-[17px] md:leading-[26px]">
                  {HERO.description}
                </p>
                <p className="max-w-[560px] font-body text-base leading-[1.4] font-bold text-white md:text-[17px]">
                  {HERO.facts}
                </p>
              </motion.div>
            </div>

            <motion.div className="order-3 lg:order-none" {...reveal(0.24)}>
              <CtaPill href={HERO.cta.href} label={HERO.cta.label} />
            </motion.div>
          </div>

          <div className="contents lg:flex lg:flex-col lg:gap-6">
            <motion.div className="order-2 flex flex-col gap-3 lg:order-none lg:gap-4" {...reveal(0.12)}>
              <p className={`${EYEBROW} text-mint`}>{HOSTS.eyebrow}</p>
              <ul className="grid gap-3 sm:grid-cols-2 lg:gap-6">
                {HOSTS.people.map((person, i) => (
                  <li
                    key={person.name}
                    className={`flex items-center gap-4 rounded-[20px] bg-white p-4 lg:flex-col lg:items-start lg:p-5 xl:p-7 ${
                      i === 1 ? "lg:mt-10" : ""
                    }`}
                  >
                    <Image
                      src={person.image}
                      alt={`${person.name}, ${person.role} at Omni Common`}
                      width={120}
                      height={120}
                      priority
                      className="size-16 shrink-0 rounded-full object-cover lg:size-24 xl:size-[120px]"
                    />
                    <div className="flex min-w-0 flex-col gap-1">
                      <h2 className="font-heading text-xl leading-[1.25] font-bold tracking-[-0.01em] text-foreground lg:text-2xl">
                        {person.name}
                      </h2>
                      <p className={`${EYEBROW} text-(--teal)`}>{person.role}</p>
                      <p className="mt-3 hidden font-body text-[15px] leading-6 text-(--foreground-muted) lg:block">
                        {person.bio}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="order-4 flex flex-wrap items-center gap-x-4 gap-y-3 lg:order-none"
              {...reveal(0.3)}
            >
              <div className="flex shrink-0" aria-hidden="true">
                {HOSTS.team.faces.map((src, i) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={40}
                    height={40}
                    className={`size-10 rounded-full object-cover ring-2 ring-(--navy) ${
                      i > 0 ? "-ml-2.5" : ""
                    }`}
                  />
                ))}
              </div>
              <p className="font-body text-[15px] leading-6 text-white/75">
                {HOSTS.team.label}{" "}
                <Link
                  href={HOSTS.team.link.href}
                  className="font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors duration-300 hover:decoration-white"
                >
                  {HOSTS.team.link.label}
                </Link>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Who it's for ─────────────────────────────────────────────────── */}
      <section className="bg-cream">
        <div
          className={`${SECTION_X} flex flex-col items-center gap-10 pt-20 pb-20 md:gap-14 md:pt-24 md:pb-28 lg:pt-[110px] lg:pb-[120px]`}
        >
          <motion.div className="flex flex-col items-center gap-4 text-center" {...reveal()}>
            <p className={`${EYEBROW} text-(--teal)`}>{AUDIENCE.eyebrow}</p>
            <h2 className={`${SECTION_HEADING} max-w-[860px] text-[clamp(2.125rem,6vw,52px)]`}>
              {AUDIENCE.heading}
            </h2>
            <p className={`${LEAD} max-w-[620px]`}>{AUDIENCE.description}</p>
          </motion.div>

          <ul className="grid w-full gap-5 md:grid-cols-3 lg:gap-6">
            {AUDIENCE.items.map((item, i) => (
              <motion.li
                key={item.title}
                className="flex flex-col gap-4 rounded-[20px] border border-(--border) bg-white p-6 sm:p-7 lg:p-8"
                {...reveal(i * 0.06)}
              >
                <span
                  className={`flex size-11 items-center justify-center rounded-full font-ui text-[15px] font-semibold ${item.badge}`}
                  aria-hidden="true"
                >
                  {`0${i + 1}`}
                </span>
                <h3 className="font-heading text-xl leading-[1.25] font-bold tracking-[-0.01em] text-foreground lg:text-2xl">
                  {item.title}
                </h3>
                <p className="font-body text-base leading-6 text-(--foreground-muted)">
                  {item.body}
                </p>
              </motion.li>
            ))}
          </ul>

          <motion.p
            className="max-w-[620px] text-center font-body text-[15px] leading-6 text-(--foreground-muted)"
            {...reveal(0.1)}
          >
            <span className="font-bold text-foreground">{AUDIENCE.not_for_lead}</span>
            {AUDIENCE.not_for}
          </motion.p>
        </div>
      </section>

      {/* ── What members get 01–04 ───────────────────────────────────────── */}
      <section className="bg-background">
        <div
          className={`${SECTION_X} grid gap-12 py-20 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-[120px] xl:grid-cols-[400px_minmax(0,1fr)] xl:gap-24`}
        >
          <motion.div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start" {...reveal()}>
            <p className={`${EYEBROW} text-(--teal)`}>{BENEFITS.eyebrow}</p>
            <h2 className={`${SECTION_HEADING} text-[clamp(2.125rem,4.6vw,52px)]`}>
              {BENEFITS.heading_main}{" "}
              <span className="block text-(--teal)">{BENEFITS.heading_accent}</span>
            </h2>
            <p className={`${LEAD} max-w-[560px]`}>{BENEFITS.description}</p>
          </motion.div>

          <ol className="flex flex-col border-t border-(--border)">
            {BENEFITS.items.map((item, i) => (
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

      {/* ── Example discussion topics ────────────────────────────────────── */}
      <section data-theme="dark-teal" className="bg-(--teal)">
        <div className={`${SECTION_X} flex flex-col gap-10 py-20 md:gap-14 md:py-24`}>
          <motion.div
            className="flex flex-col-reverse gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
            {...reveal()}
          >
            <h2 className="max-w-[760px] font-heading text-[clamp(1.75rem,4.3vw,41px)] leading-[1.12] font-bold tracking-[-0.023em] text-white">
              {TOPICS.heading_main} <span className="text-mint">{TOPICS.heading_accent}</span>
            </h2>
            <p className={`${EYEBROW} shrink-0 text-lime`}>{TOPICS.eyebrow}</p>
          </motion.div>

          <ul className="grid gap-4 border-t border-white/20 pt-9 md:grid-cols-2 lg:gap-5">
            {TOPICS.items.map((topic, i) => (
              <motion.li
                key={topic}
                className="flex gap-4 rounded-[20px] bg-white/8 p-5 sm:p-6"
                {...reveal(i * 0.04)}
              >
                <span
                  className="font-heading text-3xl leading-none font-extrabold text-lime"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <p className="font-body text-base leading-6 font-semibold text-white/90 md:text-[17px]">
                  {topic}
                </p>
              </motion.li>
            ))}
          </ul>

          <motion.p className="font-body text-[15px] leading-6 text-white/70" {...reveal(0.1)}>
            {TOPICS.note}
          </motion.p>
        </div>
      </section>

      {/* ── Request form ─────────────────────────────────────────────────── */}
      <section id={FORM_ANCHOR} className="scroll-mt-20 bg-cream">
        <div
          className={`${SECTION_X} grid gap-12 py-20 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-[120px] xl:grid-cols-[400px_minmax(0,1fr)] xl:gap-24`}
        >
          <motion.div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start" {...reveal()}>
            <p className={`${EYEBROW} text-(--teal)`}>{REQUEST.eyebrow}</p>
            <h2 className={`${SECTION_HEADING} text-[clamp(2.125rem,4.6vw,52px)]`}>
              {REQUEST.heading}
            </h2>
            <p className={`${LEAD} max-w-[560px]`}>{REQUEST.description}</p>

            <ol className="mt-3 flex flex-col gap-5">
              {REQUEST.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-(--navy) font-ui text-sm font-semibold text-lime"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="font-heading text-lg leading-[1.25] font-bold tracking-[-0.01em] text-foreground">
                      {step.title}
                    </h3>
                    <p className="font-body text-[15px] leading-6 text-(--foreground-muted)">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>

          <motion.div className="min-w-0" {...reveal(0.08)}>
            <div className="rounded-[20px] border border-(--border) bg-white p-5 sm:p-7 lg:p-9">
              <CommunityRequestForm />
            </div>
            <p className="mt-5 font-body text-[15px] leading-6 text-(--foreground-muted)">
              {REQUEST.footnote}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Ground rules ─────────────────────────────────────────────────── */}
      <section data-theme="dark" className="bg-(--navy)">
        <div className={`${SECTION_X} flex flex-col gap-10 py-20 md:gap-14 md:py-24`}>
          <motion.div
            className="flex flex-col-reverse gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
            {...reveal()}
          >
            <h2 className="max-w-[760px] font-heading text-[clamp(1.75rem,4.3vw,41px)] leading-[1.12] font-bold tracking-[-0.023em] text-white">
              {RULES.heading_main} <span className="text-lime">{RULES.heading_accent}</span>
            </h2>
            <p className={`${EYEBROW} shrink-0 text-mint`}>{RULES.eyebrow}</p>
          </motion.div>

          <ol className="grid gap-x-10 gap-y-9 border-t border-white/20 pt-9 md:grid-cols-3">
            {RULES.items.map((item, i) => (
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
          </ol>

          <motion.div {...reveal(0.1)}>
            <CtaPill href={RULES.cta.href} label={RULES.cta.label} />
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

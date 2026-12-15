"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Footer } from "@/components/footer";
import { caseStudies } from "@/data/case-studies";
import type { EntryKey, Offer } from "@/data/offers";

/* ──────────────────────────────────────────────────────────────────────────────
   Shared landing page for the red-door sprint offers. Content lives in
   src/data/offers.ts. One call to action per page: the HubSpot form in the
   footer (#lets-chat). The entry offer can be switched with ?entry=month or
   ?entry=forecast so the same page serves the sprint's entry-offer test.
   ────────────────────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1] as const;
const CTA_HREF = "#lets-chat";

function readEntryKey(): EntryKey {
  if (typeof window === "undefined") return "free";
  const value = new URLSearchParams(window.location.search).get("entry");
  return value === "month" || value === "forecast" ? value : "free";
}

function Eyebrow({
  children,
  color = "var(--teal)",
  as: Tag = "p",
  className = "",
}: {
  children: React.ReactNode;
  color?: string;
  as?: "p" | "h2";
  className?: string;
}) {
  return (
    <Tag
      className={`text-[11.5px] font-semibold uppercase ${className}`}
      style={{
        fontFamily: "var(--font-inter)",
        color,
        letterSpacing: "2.88px",
        lineHeight: "15.36px",
      }}
    >
      {children}
    </Tag>
  );
}

function ArrowUpRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.5 11.5 4.5M11.5 4.5H5.75M11.5 4.5v5.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Check({ color }: { color: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="mt-[3px] shrink-0"
    >
      <path
        d="M4 9.5 7.5 13 14 5.5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function OfferLanding({ offer }: { offer: Offer }) {
  const [entryKey, setEntryKey] = useState<EntryKey>("free");

  useEffect(() => {
    const key = readEntryKey();
    setEntryKey(key);
    if (typeof window.gtag === "function") {
      window.gtag("event", "offer_view", { offer: offer.key, entry_variant: key });
    }
  }, [offer.key]);

  const entry = offer.entry[entryKey];
  const caseStudy = offer.proof.caseStudySlug
    ? caseStudies.find((s) => s.slug === offer.proof.caseStudySlug)
    : undefined;

  const trackCta = (placement: string) => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "offer_cta_click", {
        offer: offer.key,
        entry_variant: entryKey,
        placement,
      });
    }
  };

  return (
    <main
      className="pt-28 md:pt-32"
      style={{ backgroundColor: "var(--cream)" }}
      data-offer={offer.key}
      data-entry={entryKey}
    >
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="site-container relative px-6 pb-20 pt-6 md:px-12 md:pb-24 md:pt-10 lg:px-24">
          <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_400px] xl:items-start xl:gap-16">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Eyebrow>{offer.hero.eyebrow}</Eyebrow>
              </motion.div>

              <motion.h1
                className="mt-5"
                style={{
                  fontFamily: "var(--font-archivo)",
                  fontWeight: 900,
                  color: "var(--navy)",
                  letterSpacing: "-0.035em",
                  fontSize: "clamp(2.25rem, 4.6vw, 3.5rem)",
                  lineHeight: 1.02,
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE }}
              >
                <span className="block">{offer.hero.headingLead}</span>
                <span className="block">
                  <span
                    className="inline"
                    style={{
                      backgroundImage:
                        "linear-gradient(to top, var(--lime) 0%, var(--lime) 44%, transparent 44%)",
                      paddingRight: "0.06em",
                      boxDecorationBreak: "clone",
                      WebkitBoxDecorationBreak: "clone",
                    }}
                  >
                    {offer.hero.headingAccent}
                  </span>
                </span>
              </motion.h1>

              <motion.p
                className="mt-7 text-lg md:text-xl"
                style={{
                  fontFamily: "var(--font-encode)",
                  color: "var(--foreground-secondary)",
                  lineHeight: 1.55,
                  maxWidth: "44ch",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.15, ease: EASE }}
              >
                {offer.hero.description}
              </motion.p>

              <motion.div
                className="mt-10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Link
                  href={CTA_HREF}
                  onClick={() => trackCta("hero")}
                  className="inline-flex items-center gap-2 rounded-full text-base font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    fontFamily: "var(--font-inter)",
                    backgroundColor: "var(--navy)",
                    color: "#fff",
                    padding: "20px 40px",
                    boxShadow: "6px 6px 0px 0px var(--lime)",
                    lineHeight: "24px",
                  }}
                >
                  {entry.cta}
                  <ArrowUpRight />
                </Link>
              </motion.div>
            </div>

            {/* Entry offer card */}
            <motion.div
              className="rounded-3xl p-7 md:p-8"
              style={{ backgroundColor: "var(--navy)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
            >
              <Eyebrow color="var(--lime)">{entry.label}</Eyebrow>
              <h2
                className="mt-3 text-2xl font-bold"
                style={{
                  fontFamily: "var(--font-archivo)",
                  color: "#fff",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.15,
                }}
              >
                {entry.title}
              </h2>
              <p
                className="mt-3 text-[15px]"
                style={{
                  fontFamily: "var(--font-encode)",
                  color: "rgba(255,255,255,0.8)",
                  lineHeight: 1.6,
                }}
              >
                {entry.body}
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {entry.bullets.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check color="var(--lime)" />
                    <span
                      className="text-[15px]"
                      style={{
                        fontFamily: "var(--font-encode)",
                        color: "#fff",
                        lineHeight: 1.45,
                      }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Sound familiar? ──────────────────────────────────────────────── */}
      <section className="site-container px-6 pb-20 md:px-12 md:pb-24 lg:px-24">
        <motion.div
          className="rounded-2xl px-7 py-8 md:px-10 md:py-10"
          style={{ backgroundColor: "#E8EEF1" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="grid gap-5 md:grid-cols-[150px_minmax(0,1fr)] md:gap-8">
            <Eyebrow as="h2" className="md:pt-1.5">
              {offer.problems.heading}
            </Eyebrow>
            <ul className="flex flex-col gap-4">
              {offer.problems.items.map((item) => (
                <li
                  key={item}
                  className="text-base md:text-lg"
                  style={{
                    fontFamily: "var(--font-encode)",
                    color: "var(--navy)",
                    fontWeight: 600,
                    lineHeight: 1.45,
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      {/* ── Founder video (hidden until a URL is set) ────────────────────── */}
      {offer.videoUrl && (
        <section className="site-container px-6 pb-20 md:px-12 md:pb-24 lg:px-24">
          <div className="overflow-hidden rounded-3xl" style={{ aspectRatio: "16 / 9" }}>
            <iframe
              src={offer.videoUrl}
              title={`${offer.name}: a short note from Omni Common`}
              className="h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </section>
      )}

      {/* ── Proof ────────────────────────────────────────────────────────── */}
      <section className="site-container px-6 pb-20 md:px-12 md:pb-24 lg:px-24">
        <motion.div
          className="rounded-3xl px-7 py-9 md:px-10 md:py-11"
          style={{ backgroundColor: "var(--navy)" }}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <Eyebrow as="h2" color="var(--lime)">
            {offer.proof.eyebrow}
          </Eyebrow>

          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)] lg:gap-12">
            <div>
              <p
                className="text-[15px]"
                style={{
                  fontFamily: "var(--font-encode)",
                  color: "rgba(255,255,255,0.82)",
                  lineHeight: 1.7,
                }}
              >
                <strong style={{ color: "#fff", fontWeight: 700 }}>
                  {offer.proof.leadBold}
                </strong>
                {offer.proof.lead}
              </p>
              {caseStudy && offer.proof.caseStudyLabel && (
                <Link
                  href={`/work/${caseStudy.slug}/`}
                  className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold transition-opacity hover:opacity-75"
                  style={{ fontFamily: "var(--font-inter)", color: "var(--mint)" }}
                >
                  {offer.proof.caseStudyLabel}
                  <ArrowUpRight />
                </Link>
              )}
            </div>

            {offer.proof.stats && (
              <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
                {offer.proof.stats.map((stat, i) => (
                  <motion.div
                    key={stat.value}
                    className="text-left sm:text-center"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.1 }}
                  >
                    <p
                      style={{
                        fontFamily: "var(--font-archivo)",
                        fontWeight: 900,
                        color: "var(--lime)",
                        letterSpacing: "-0.03em",
                        fontSize: "clamp(1.6rem, 2.5vw, 2.1rem)",
                        lineHeight: 1.05,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {stat.value}
                    </p>
                    <p
                      className="mt-2 text-[13px] sm:mx-auto"
                      style={{
                        fontFamily: "var(--font-encode)",
                        color: "rgba(255,255,255,0.72)",
                        lineHeight: 1.5,
                        maxWidth: "26ch",
                      }}
                    >
                      {stat.caption}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}

            {offer.proof.list && (
              <ul className="grid gap-4 sm:grid-cols-2">
                {offer.proof.list.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check color="var(--lime)" />
                    <span
                      className="text-[15px]"
                      style={{
                        fontFamily: "var(--font-encode)",
                        color: "#fff",
                        lineHeight: 1.5,
                      }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section className="site-container px-6 pb-20 md:px-12 md:pb-24 lg:px-24">
        <Eyebrow as="h2">{offer.steps.eyebrow}</Eyebrow>
        <div className="mt-8 grid gap-5 md:grid-cols-3 md:gap-6">
          {offer.steps.items.map((step, i) => (
            <motion.div
              key={step.title}
              className="rounded-2xl border bg-white p-7 md:p-8"
              style={{ borderColor: "#F0E9C8" }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
            >
              <p
                className="text-[13px] font-bold"
                style={{
                  fontFamily: "var(--font-inter)",
                  color: "var(--teal)",
                  letterSpacing: "0.08em",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3
                className="mt-2 text-xl font-bold"
                style={{
                  fontFamily: "var(--font-archivo)",
                  color: "var(--navy)",
                  letterSpacing: "-0.01em",
                }}
              >
                {step.title}
              </h3>
              <p
                className="mt-3 text-[15px]"
                style={{
                  fontFamily: "var(--font-encode)",
                  color: "var(--foreground-muted)",
                  lineHeight: 1.65,
                }}
              >
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Entry offer band ─────────────────────────────────────────────── */}
      <section className="site-container px-6 pb-24 md:px-12 md:pb-28 lg:px-24">
        <motion.div
          className="flex flex-col gap-7 rounded-3xl px-7 py-9 md:flex-row md:items-center md:justify-between md:px-10 md:py-10"
          style={{ backgroundColor: "var(--lime)" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div>
            <Eyebrow>{entry.label}</Eyebrow>
            <h2
              className="mt-2 text-2xl font-bold md:text-3xl"
              style={{
                fontFamily: "var(--font-archivo)",
                color: "var(--navy)",
                letterSpacing: "-0.02em",
              }}
            >
              {entry.title}
            </h2>
            <p
              className="mt-2 text-[15px]"
              style={{
                fontFamily: "var(--font-encode)",
                color: "#1F3A2E",
                lineHeight: 1.6,
                maxWidth: "52ch",
              }}
            >
              {entry.body}
            </p>
          </div>

          <Link
            href={CTA_HREF}
            onClick={() => trackCta("entry_band")}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full text-base font-semibold transition-transform hover:-translate-y-0.5 md:self-auto"
            style={{
              fontFamily: "var(--font-inter)",
              backgroundColor: "var(--navy)",
              color: "#fff",
              padding: "18px 36px",
              lineHeight: "24px",
            }}
          >
            {entry.cta}
            <ArrowUpRight />
          </Link>
        </motion.div>
      </section>

      <Footer
        theme="default"
        hideLocalNote
        hideWebsiteLink
        content={{
          eyebrow: offer.closing.eyebrow,
          heading: offer.closing.heading,
          heading_accent: offer.closing.headingAccent,
          heading_accent_scale: 0.8,
          description: offer.closing.description,
          cta_button: entry.cta,
        }}
      />
    </main>
  );
}

/* ──────────────────────────────────────────────────────────────────────────────
   Red-door sprint offers (GTM test, Dec 2026 to Feb 2027)

   One landing page per offer, driven by this file. Every stat below is taken
   from a case study already published in src/data/case-studies.ts, except the
   AI Enablement offer, which has no client case study yet and uses a plain
   list of what Omni Common runs internally. Claims need Ryan's sign-off
   before these pages go live (plan task 22, "Claims and privacy pass").
   ────────────────────────────────────────────────────────────────────────── */

export type EntryKey = "free" | "month" | "forecast";

export type EntryOffer = {
  /** Small label above the card title */
  label: string;
  title: string;
  body: string;
  bullets: string[];
  cta: string;
};

export type OfferStat = { value: string; caption: string };

export type Offer = {
  slug: string;
  /** Short name used in analytics events and UTMs */
  key: string;
  name: string;
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    description: string;
  };
  /** "Sound familiar?" block, in the buyer's words */
  problems: { heading: string; items: string[] };
  proof: {
    eyebrow: string;
    leadBold: string;
    lead: string;
    stats?: OfferStat[];
    /** Used instead of stats when there is no client number to show */
    list?: string[];
    /** Slug in case-studies.ts. The link renders only if that study exists. */
    caseStudySlug?: string;
    caseStudyLabel?: string;
  };
  steps: { eyebrow: string; items: { title: string; body: string }[] };
  /** Entry offer shown by default, plus the two sprint-wide test variants */
  entry: Record<EntryKey, EntryOffer>;
  closing: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    description: string;
  };
  /** Optional 60 to 90 second founder video. Section is hidden until set. */
  videoUrl?: string;
};

/* Sprint-wide entry variants (plan: "Entry offer, tested across all of them").
   Select with ?entry=month or ?entry=forecast. Default is the offer's own
   free deliverable, which is what the cold emails promise. */

const ENTRY_MONTH: EntryOffer = {
  label: "How we start",
  title: "First month free",
  body: "Start with a two-month engagement and the first month is on us. Crawl, walk, run: a small first project, a forecast that names the payback month, then actuals against forecast every month.",
  bullets: [
    "Two-month minimum, month one free",
    "A forecast with the month it pays back",
    "Actuals against forecast, monthly",
  ],
  cta: "Start with a free month",
};

const ENTRY_FORECAST: EntryOffer = {
  label: "How we start",
  title: "Free growth forecast",
  body: "Before any commitment, we build your 12-month forecast: what to expect by channel, where to invest, and the month it pays back.",
  bullets: [
    "12 months, channel by channel",
    "Where the next dollar should go",
    "The month the investment pays back",
  ],
  cta: "Show me the number",
};

export const offers: Offer[] = [
  /* ── 1. AI Search Visibility ─────────────────────────────────────────── */
  {
    slug: "ai-search-visibility",
    key: "ai_search_visibility",
    name: "AI Search Visibility",
    meta: {
      title: "AI Search Visibility: is ChatGPT recommending you?",
      description:
        "Find out what ChatGPT, Gemini and Perplexity say when buyers ask about your category. Free AI visibility check from Omni Common.",
    },
    hero: {
      eyebrow: "AI Search Visibility",
      headingLead: "Is ChatGPT recommending you,",
      headingAccent: "or a competitor?",
      description:
        "Buyers now ask AI what to buy before they open Google. We show you what ChatGPT, Gemini and Perplexity say about your brand, then do the work that gets you named.",
    },
    problems: {
      heading: "Sound familiar?",
      items: [
        "Your category has AI answers, and you are not in them.",
        "Rankings look fine, but AI answers pull from mentions across the web, not just your own site.",
        "Nobody on the team owns it, and the rules change every month.",
      ],
    },
    proof: {
      eyebrow: "Proof",
      leadBold: "NumberBarn, a phone number marketplace.",
      lead: " Search growth had stalled. We rebuilt content, technical SEO and digital PR as one system, and AI assistants started sending buyers.",
      stats: [
        { value: "+1,100%", caption: "ChatGPT-referred purchases" },
        { value: "46 → 60", caption: "Domain Rating, from earned mentions and links" },
        { value: "+270%", caption: "net-new buyers" },
      ],
      caseStudySlug: "numberbarn",
      caseStudyLabel: "Read the NumberBarn case study",
    },
    steps: {
      eyebrow: "How it works",
      items: [
        {
          title: "See it",
          body: "The free check: what the three big AI assistants say about you and two competitors today, with screenshots.",
        },
        {
          title: "Fix it",
          body: "We work on what AI models read: your pages, your product data, and mentions in the places they trust. Content, technical SEO and digital PR, run together.",
        },
        {
          title: "Track it",
          body: "Monthly share of AI answers and AI-referred purchases, reported against the forecast you bought.",
        },
      ],
    },
    entry: {
      free: {
        label: "Start here",
        title: "Free AI visibility check",
        body: "Tell us your site and two competitors. We send back what AI says about each of you and where the gaps are.",
        bullets: [
          "ChatGPT, Gemini and Perplexity, side by side",
          "You against two competitors you choose",
          "The specific gaps keeping you out of the answer",
        ],
        cta: "Get my free check",
      },
      month: ENTRY_MONTH,
      forecast: ENTRY_FORECAST,
    },
    closing: {
      eyebrow: "No charge, no call required",
      heading: "Get your free",
      headingAccent: " AI visibility check.",
      description:
        "Send us your site and two competitors. We'll reply with the screenshots and the gaps within a week.",
    },
  },

  /* ── 2. Community Growth Engine ──────────────────────────────────────── */
  {
    slug: "community-growth-engine",
    key: "community_growth_engine",
    name: "Community Growth Engine",
    meta: {
      title: "Community Growth Engine for multi-location brands",
      description:
        "One event fuels every channel. Local events turned into email, social, loyalty and local search growth, measured per location.",
    },
    hero: {
      eyebrow: "Community Growth Engine · Franchise and multi-location",
      headingLead: "One event",
      headingAccent: "fuels every channel.",
      description:
        "For franchise systems and multi-location brands. We run local events, then turn each one into email, social, loyalty and local search growth you can measure per location.",
    },
    problems: {
      heading: "Sound familiar?",
      items: [
        "Digital is noisy, and every location is bidding on the same local clicks.",
        "Locations run events, but nothing gets captured or reused afterward.",
        "Head office cannot see which local spend brings people back.",
      ],
    },
    proof: {
      eyebrow: "Proof",
      leadBold: "Two multi-location cafe groups in San Diego.",
      lead: " Both were leaning on ads and discounts. We built a calendar of community events and tied every one to email, loyalty and local search.",
      stats: [
        { value: "29% → 41%", caption: "returning customer share at Lofty Coffee" },
        { value: "7% → 23%", caption: "loyalty program penetration at Lofty Coffee" },
        { value: "+21%", caption: "Q1 cafe sales year over year at Talitha" },
      ],
      caseStudySlug: "lofty-coffee",
      caseStudyLabel: "Read the Lofty Coffee case study",
    },
    steps: {
      eyebrow: "How it works",
      items: [
        {
          title: "Plan",
          body: "A 90-day event calendar per market, built from your customer data and what each neighborhood already shows up for.",
        },
        {
          title: "Run",
          body: "We run the events and capture what they produce: sign-ups, photos, press, reviews and loyalty members.",
        },
        {
          title: "Compound",
          body: "Each event becomes email, social, local search and loyalty activity. You see visits and repeat rate per location, against forecast.",
        },
      ],
    },
    entry: {
      free: {
        label: "Start here",
        title: "Free one-location plan",
        body: "Pick one location. We map three events for it and show how each one feeds every channel.",
        bullets: [
          "Three events matched to one of your locations",
          "How each feeds email, social, loyalty and local search",
          "What each should produce in visits and repeat customers",
        ],
        cta: "Get my free plan",
      },
      month: ENTRY_MONTH,
      forecast: ENTRY_FORECAST,
    },
    closing: {
      eyebrow: "No charge, no call required",
      heading: "Get a free plan",
      headingAccent: " for one location.",
      description:
        "Tell us the brand and the location. We'll send a three-event plan within a week.",
    },
  },

  /* ── 3. AI Enablement for the Martech Stack ──────────────────────────── */
  {
    slug: "ai-enablement",
    key: "ai_enablement",
    name: "AI Enablement for the Martech Stack",
    meta: {
      title: "AI enablement for your marketing stack",
      description:
        "AI connected to the marketing tools you already run, so reporting, planning and tracking stop being manual. Free stack map from Omni Common.",
    },
    hero: {
      eyebrow: "AI Enablement · Marketing operations",
      headingLead: "AI across your marketing stack,",
      headingAccent: "actually working.",
      description:
        "Most teams bought AI seats and still build the Monday report by hand. We connect AI to the tools you already run, so reporting, planning and tracking stop being manual work.",
    },
    problems: {
      heading: "Sound familiar?",
      items: [
        "AI pilots everywhere, nothing in production.",
        "Reporting still means exporting from five platforms and pasting into a sheet.",
        "No one owns the wiring between your tools.",
      ],
    },
    proof: {
      eyebrow: "Proof",
      leadBold: "We built it for our own agency first.",
      lead: " Omni Common runs client reporting and planning on AI connected to GA4, Google Ads, Search Console, Shopify, Meta, Klaviyo and HubSpot. These run today:",
      list: [
        "Weekly KPI and attribution reporting across every platform",
        "Content calendars and briefs built from live search data",
        "A weekly sales pipeline read straight from the CRM",
        "Channel tracking that reconciles ad platforms against real orders",
      ],
    },
    steps: {
      eyebrow: "How it works",
      items: [
        {
          title: "Map",
          body: "The free stack map: your tools, your recurring work, and the three workflows worth automating first.",
        },
        {
          title: "Wire",
          body: "We connect AI to your data and build each workflow inside the tools your team already uses. No new platform to learn.",
        },
        {
          title: "Hand over",
          body: "Your team owns it. We document every workflow, train the people who run it, and stay on for changes if you want us to.",
        },
      ],
    },
    entry: {
      free: {
        label: "Start here",
        title: "Free stack map",
        body: "Tell us which tools you run. We send back the three workflows we would automate first and what each needs.",
        bullets: [
          "The three workflows to automate first",
          "What each needs: data, access and an owner",
          "An estimate of hours saved per week",
        ],
        cta: "Get my free stack map",
      },
      month: ENTRY_MONTH,
      forecast: ENTRY_FORECAST,
    },
    closing: {
      eyebrow: "No charge, no call required",
      heading: "Get your free",
      headingAccent: " stack map.",
      description:
        "List the marketing tools you use. We'll reply with the three workflows we'd automate first within a week.",
    },
  },

  /* ── 4. Shopify Ecommerce Growth ─────────────────────────────────────── */
  {
    slug: "shopify-growth",
    key: "shopify_growth",
    name: "Shopify Ecommerce Growth",
    meta: {
      title: "Shopify growth: every dashboard is green, orders are down",
      description:
        "For Shopify brands with flat orders. One reconciled number, a 12-month forecast, and paid, SEO, AI search and digital PR run as one system.",
    },
    hero: {
      eyebrow: "Shopify Ecommerce Growth",
      headingLead: "Every dashboard is green.",
      headingAccent: "Orders are down.",
      description:
        "For Shopify brands spending on Google and Meta with flat orders. We reconcile every platform against Shopify, forecast the next 12 months, then run paid, SEO, AI search, content and digital PR as one system.",
    },
    problems: {
      heading: "Sound familiar?",
      items: [
        "Google and Meta both take credit for the same order.",
        "ROAS is up. Revenue is not.",
        "Every budget meeting turns into an argument about whose number is right.",
      ],
    },
    proof: {
      eyebrow: "Proof",
      leadBold: "TRIO Flatmount, a Shopify brand.",
      lead: " Orders were running 23% below the prior year while four platforms reported four different numbers. We built one reconciled number, then moved the mix toward search.",
      stats: [
        { value: "−23% → +48%", caption: "year-over-year order growth" },
        { value: "~4×", caption: "search-attributed orders" },
        { value: "+16%", caption: "transactions ahead of the forecast we sold" },
      ],
      // No case study link: the TRIO page is still gated as "coming soon".
    },
    steps: {
      eyebrow: "How it works",
      items: [
        {
          title: "Reconcile",
          body: "Shopify, GA4, Google Ads, Meta and your post-purchase survey, brought into one channel-by-channel view of where orders come from.",
        },
        {
          title: "Forecast",
          body: "A 12-month model: orders by channel, where to invest, and the month it pays back.",
        },
        {
          title: "Execute",
          body: "Paid, SEO, AI search, content and digital PR run together. Budget steps up only when the prior month's numbers earn it.",
        },
      ],
    },
    entry: {
      free: {
        label: "Start here",
        title: "Free 12-month growth forecast",
        body: "We build your forecast before any commitment, so the first conversation is about your number, not our pitch.",
        bullets: [
          "Orders by channel, reconciled against Shopify",
          "Where the next dollar should go",
          "The month the investment pays back",
        ],
        cta: "Show me my number",
      },
      month: ENTRY_MONTH,
      forecast: ENTRY_FORECAST,
    },
    closing: {
      eyebrow: "No charge, no commitment",
      heading: "Get your free",
      headingAccent: " growth forecast.",
      description:
        "Tell us your store and roughly what you spend on ads. We'll reply with next steps for your 12-month forecast.",
    },
  },
];

export function getOffer(slug: string): Offer | undefined {
  return offers.find((o) => o.slug === slug);
}

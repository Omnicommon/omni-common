/* ──────────────────────────────────────────────────────────────────────────────
   Red-door sprint offers (GTM test, Dec 2026 to Feb 2027)

   One landing page per offer, driven by this file. Copy follows Ryan's GTM
   flow map (page 2, "the stories"): one real story per offer, and a headline
   that matches the emails. The earlier headline is kept as hero.original and
   shows with ?hero=original.

   Stats come from case studies already published in src/data/case-studies.ts,
   with two exceptions that are NOT in any published case study and need a
   source before these pages go live:
     - SEO / GEO hero: "9 AI orders a month to 276" (from Ryan's flow map)
     - AI Enablement: "80 hours down to 8" (Omni Common's own workflow)
   NumberBarn's Domain Rating of 75 was read from Ahrefs on 2026-12-23.
   Claims need Ryan's sign-off before these pages go live (plan task 22,
   "Claims and privacy pass").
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
    /** Earlier headline, shown with ?hero=original */
    original?: { headingLead: string; headingAccent: string };
  };
  /** The story the four emails tell: what we did, in order */
  story?: {
    eyebrow: string;
    heading: string;
    intro?: string;
    moves: string[];
    result?: string;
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
    /** A second, shorter proof point with its own case study link */
    also?: { text: string; caseStudySlug: string; label: string };
  };
  steps: { eyebrow: string; items: { title: string; body: string }[] };
  /** Entry offer shown by default, plus the two sprint-wide test variants */
  entry: Record<EntryKey, EntryOffer>;
  closing: {
    eyebrow: string;
    heading: string;
    headingAccent: string;
    description: string;
    /** Label and hint for the form's free-text box: what we need to start */
    messageLabel: string;
    messagePlaceholder: string;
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
  /* ── 1. SEO / GEO (AI search visibility) ─────────────────────────────── */
  {
    slug: "ai-search-visibility",
    key: "ai_search_visibility",
    name: "SEO / GEO",
    meta: {
      title: "SEO and GEO: is ChatGPT recommending you?",
      description:
        "Find out what ChatGPT, Gemini and Perplexity say when buyers ask about your category. Free AI visibility check from Omni Common.",
    },
    hero: {
      eyebrow: "SEO / GEO · AI search visibility",
      headingLead: "From 9 AI orders a month",
      headingAccent: "to 276.",
      description:
        "That's one client, across ChatGPT, Gemini and the rest, over two years. Buyers now ask AI what to buy before they open Google. We show you what AI says about your brand, then do the work that gets you named.",
      original: {
        headingLead: "Is ChatGPT recommending you,",
        headingAccent: "or a competitor?",
      },
    },
    story: {
      eyebrow: "What we did",
      heading: "No trick. A year of work.",
      intro:
        "Growth was slowing while the marketing budget nearly doubled. This is what turned it.",
      moves: [
        "Wrote 49 articles in a year.",
        "Ran studies the press picked up.",
        "Made the site one Google can actually read.",
      ],
      result: "Orders from free Google search: up 51%.",
    },
    problems: {
      heading: "Sound familiar?",
      items: [
        "Your category has AI answers, and you are not in them.",
        "Everybody is talking about GEO and LLMs, and nobody can tell you what to do about it.",
        "Rankings look fine, but AI answers pull from mentions across the web, not just your own site.",
      ],
    },
    proof: {
      eyebrow: "Proof",
      leadBold: "NumberBarn, a phone number marketplace.",
      lead: " Search growth had stalled. We rebuilt content, technical SEO and digital PR as one system, and AI assistants started sending buyers.",
      stats: [
        { value: "+1,100%", caption: "ChatGPT-referred purchases" },
        { value: "46 → 75", caption: "Domain Rating, from earned mentions and links" },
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
      messageLabel: "Your website and two competitors",
      messagePlaceholder: "yoursite.com, competitor-one.com, competitor-two.com",
    },
  },

  /* ── 2. Community Development ────────────────────────────────────────── */
  {
    slug: "community-growth-engine",
    key: "community_growth_engine",
    name: "Community Development",
    meta: {
      title: "Community Development for multi-location brands",
      description:
        "One event fuels every channel. Local events turned into email, social, loyalty and local search growth, measured per location.",
    },
    hero: {
      eyebrow: "Community Development · Franchise and multi-location",
      headingLead: "700,000 customers. No way to reach them.",
      headingAccent: "We fixed that.",
      description:
        "A six-cafe group with 15 years of regulars had fewer than 200 emails, and new customers were falling 20% a year. We got them out into the neighborhood. Returning customers went from 29% to 41% of the base. We do the same for franchise and multi-location brands.",
      original: {
        headingLead: "One event",
        headingAccent: "fuels every channel.",
      },
    },
    story: {
      eyebrow: "The loop",
      heading: "How you get more regulars.",
      intro:
        "Hardly anyone sees an ad. People do see you out in the neighborhood. So that is where we go.",
      moves: [
        "Show up at local stuff.",
        "Get the email.",
        "Give them a reason to come back.",
        "Do it again.",
      ],
      result: "One event feeds email, social, reviews and loyalty.",
    },
    problems: {
      heading: "Sound familiar?",
      items: [
        "Some locations thrive and others don't, and nobody can say why.",
        "Locations run events, but nothing gets captured or reused afterward.",
        "Head office cannot see which local spend brings people back.",
      ],
    },
    proof: {
      eyebrow: "Proof",
      leadBold: "Lofty Coffee, six cafes in San Diego.",
      lead: " Everybody loved them, and nobody could reach them: about 700,000 customer records and fewer than 200 email opt-ins. We built a calendar of community events and tied every one to email, loyalty and local search. Talitha, a second cafe group, runs the same play.",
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
          title: "Map",
          body: "The free event database: the local events near one location, scored for fit, in your own Notion.",
        },
        {
          title: "Show up",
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
        title: "Free event database for one location",
        body: "Pick one location. We find the local events worth showing up to, score each one for fit, and build the list in your own Notion. Free, and you keep it.",
        bullets: [
          "The local events near one of your locations",
          "Each one scored for fit with your brand",
          "Built in your own Notion, yours to keep",
        ],
        cta: "Get my free event database",
      },
      month: ENTRY_MONTH,
      forecast: ENTRY_FORECAST,
    },
    closing: {
      eyebrow: "No charge, no call required",
      heading: "Get a free event database",
      headingAccent: " for one location.",
      description:
        "Tell us the brand, how many locations you have, and which one to start with. We'll build the database within a week.",
      messageLabel: "Your brand and locations",
      messagePlaceholder: "Brand, how many locations, and which one to start with",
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
      headingLead: "We were drowning in AI tools,",
      headingAccent: "too.",
      description:
        "ChatGPT, Claude, Grok, Gemini, Perplexity. Every tool worked. None of them worked together. So we built one system that runs the rest, connected to the tools a marketing team already uses. Now we set it up for other teams.",
      original: {
        headingLead: "AI across your marketing stack,",
        headingAccent: "actually working.",
      },
    },
    story: {
      eyebrow: "Where to start",
      heading: "What we'd hook up first.",
      intro:
        "AI usually pays back first on copy and paste: pulling numbers out of one tool and into another.",
      moves: ["Reporting.", "Data pulls.", "First drafts."],
      result: "A person still checks it.",
    },
    problems: {
      heading: "Sound familiar?",
      items: [
        "You love AI and use it every day. It's starting to feel a bit out of control.",
        "Reporting still means exporting from five platforms and pasting into a sheet.",
        "No one owns the wiring between your tools.",
      ],
    },
    proof: {
      eyebrow: "Proof",
      leadBold: "We built it for our own agency first.",
      lead: " Pulling apart a client's sales data used to take us 80 hours. Now it takes 8. Omni Common runs client reporting and planning on AI connected to GA4, Google Ads, Search Console, Shopify, Meta, Klaviyo and HubSpot. These run today:",
      stats: [
        { value: "80 → 8", caption: "hours to pull apart a client's sales data" },
      ],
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
      messageLabel: "Your marketing tools",
      messagePlaceholder: "The tools you run, and what eats the most hours each week",
    },
  },

  /* ── 4. Fractional CMO / marketing department in a box ───────────────── */
  {
    slug: "fractional-cmo",
    key: "fractional_cmo",
    name: "Fractional CMO",
    meta: {
      title: "A fractional CMO and the marketing team behind them",
      description:
        "For owner-led businesses without a senior marketer. A fractional CMO owns the plan and the number, and one team runs paid, SEO, content, email and PR.",
    },
    hero: {
      eyebrow: "Fractional CMO · Marketing department in a box",
      headingLead: "Down 23%. Then up 48%.",
      headingAccent: "Here's the plan.",
      description:
        "One client's orders were running 23% below the year before, with no plan to turn it around. We built one plan, and one team ran it. A year later, orders were up 48%. For owner-led businesses without a senior marketer: a fractional CMO who owns the plan, and the team to carry it out.",
      original: {
        headingLead: "A marketing leader,",
        headingAccent: "and the team to execute.",
      },
    },
    story: {
      eyebrow: "The plan",
      heading: "Five moves, in order.",
      intro: "No magic ad. This is what we did for that client, and the order mattered.",
      moves: [
        "One number everybody trusts.",
        "A brand people remember.",
        "A site built for how people shop.",
        "Ads. More only when last month paid off.",
        "Free search, press and creators.",
      ],
      result:
        "Orders from search went up about 4x, and June was the best month in company history.",
    },
    problems: {
      heading: "Sound familiar?",
      items: [
        "You want to grow, but you don't know how much to spend, what to do, or where.",
        "You've hired agencies and freelancers. Nobody owns the whole plan.",
        "A full-time CMO is a hire you're not ready to make.",
      ],
    },
    proof: {
      eyebrow: "Proof",
      leadBold: "TRIO Flatmount, Starlink mounting systems.",
      lead: " An early paid-search advantage had eroded, about 7 in 10 customers had never heard of the brand before they bought, and four platforms reported four different numbers. We built the brand, built one number to trust, then shifted growth toward organic.",
      stats: [
        { value: "+48%", caption: "orders year over year, from 23% down a year earlier" },
        { value: "~4×", caption: "search-attributed orders" },
        { value: "+16%", caption: "gross transactions against the forecast we sold" },
      ],
      caseStudySlug: "trio-flatmount",
      caseStudyLabel: "Read the TRIO Flatmount case study",
      also: {
        text: "In B2B software, RapidGarden POS cut cost per lead 55% and grew monthly qualified leads 157%.",
        caseStudySlug: "rapid-garden",
        label: "Read the RapidGarden POS case study",
      },
    },
    steps: {
      eyebrow: "How it works",
      items: [
        {
          title: "Diagnose",
          body: "We start with customer research: who buys, why, and what nearly stopped them. Then your numbers, your channels and your team.",
        },
        {
          title: "Plan",
          body: "A 90-day plan with a forecast: what to do first, what it should return, and the milestones we answer to.",
        },
        {
          title: "Run",
          body: "Your fractional CMO leads. One team executes across every channel. You see actuals against forecast every month.",
        },
      ],
    },
    entry: {
      free: {
        label: "Start here",
        title: "Free 90-day marketing plan",
        body: "We write your first 90 days before any commitment, so the first conversation is about your plan, not our pitch.",
        bullets: [
          "The three priorities we'd start with",
          "A forecast with the month it pays back",
          "Milestones you can hold us to",
        ],
        cta: "Send me the plan",
      },
      month: ENTRY_MONTH,
      forecast: ENTRY_FORECAST,
    },
    closing: {
      eyebrow: "No charge, no commitment",
      heading: "Get your free",
      headingAccent: " 90-day plan.",
      description:
        "Tell us about your business and who runs marketing today. We'll reply with next steps for your 90-day plan.",
      messageLabel: "Your business",
      messagePlaceholder: "Website, who runs marketing today, and rough yearly revenue",
    },
  },
];

export function getOffer(slug: string): Offer | undefined {
  return offers.find((o) => o.slug === slug);
}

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

   Page 3 of the flow map ("two outlines") added, on 2026-12-29:
     - Fractional CMO hero: "Down 30%. Then up 69%." This is Ryan's figure.
       The published TRIO case study, and the proof stats below, say 23% down
       to 48% up (first half of 2025 against first half of 2026). The two
       need to be reconciled before this page goes live.
     - The "who we are" blocks (about): 15+ years, $1M to $20M, about 150
       markets, the 2013 Google penalty, five companies at once. All from
       Ryan's flow map, none from a published case study.
     - Still to add to SEO / GEO once cleared: the campground and ghosting
       studies.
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
  /** A second list block: what the work covers, as short titled lines */
  covers?: {
    eyebrow: string;
    heading: string;
    intro?: string;
    items: { title: string; body: string }[];
  };
  /** Who is asking: Omni Common in a few lines */
  about?: { eyebrow: string; heading: string; body: string };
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
    /** A second, optional question. Saved in the same HubSpot property. */
    extraLabel?: string;
    extraPlaceholder?: string;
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
    about: {
      eyebrow: "Who's asking",
      heading: "We've seen search change on people before.",
      body: "We're Omni Common, run by operators. In 2013 we were running growth at an online marketplace when Google hit us with a penalty. Traffic tanked. Orders tanked. We dug out, then nearly tripled the business in three years. Now search is changing on everybody, and we're treating AI the same way: test it, track it, do more of what works.",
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
      extraLabel: "What are you seeing in search right now?",
      extraPlaceholder: "Up, down, weird?",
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
        "Get the email and the number.",
        "Give them a reason to come back.",
        "Do it again.",
      ],
      result: "Events get people in the first time. Email and text get them in the next time.",
    },
    covers: {
      eyebrow: "What one event feeds",
      heading: "Ours keep going on Monday.",
      intro:
        "Most brands do an event and then go quiet. Nobody tracks it, so nobody knows if it worked. One of ours has five jobs.",
      items: [
        { title: "New customers", body: "New people find you, in person." },
        { title: "Social", body: "A week of real posts from one Saturday." },
        { title: "Press", body: "A reason for local news to call." },
        {
          title: "Local SEO",
          body: "Reviews, links and updated listings for the locations nearby.",
        },
        {
          title: "Email and text",
          body: "The big one. Every event collects the email and the number, so you can invite people back. At Lofty Coffee the text list went from 0 to about 6,000, and loyalty members visit about 4x as often as the average customer.",
        },
      ],
    },
    about: {
      eyebrow: "Who's asking",
      heading: "We've run growth one market at a time.",
      body: "We're Omni Common, run by operators, 15+ years in. We used to run growth for a marketplace in about 150 markets. Now we help brands with a lot of locations own one market at a time: events, social, press, local SEO, email and text. When it works, we take it to the next one.",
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
          body: "The free event database: the local events across one market, scored for fit, in your own Notion.",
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
        title: "Free event database for one market",
        body: "Pick one market. We find the local events worth showing up to across the whole market, score each one for fit, and build the list in your own Notion. Free, and you keep it.",
        bullets: [
          "The local events across one of your markets",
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
      headingAccent: " for one market.",
      description:
        "Pick one market. Tell us the brand, where your locations are, and which market to start with. We'll build the database within a week.",
      messageLabel: "Your brand and markets",
      messagePlaceholder: "Brand, how many locations, and the markets you're in",
      extraLabel: "Which market should we start with?",
      extraPlaceholder: "City or metro area",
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
        "Too many AI tools? We tell you which one fits, set it up for your whole team, and connect it to the marketing and sales tools you already run. Free stack map from Omni Common.",
    },
    hero: {
      eyebrow: "AI Enablement · Marketing operations",
      headingLead: "Too many AI tools?",
      headingAccent: "We'll pick the one that fits and set it up.",
      description:
        "ChatGPT, Claude, Grok, Gemini, and a new one every week. We were drowning in them too. So we tested, kept what worked, and hooked it into our real numbers. Tell us what you run. We'll tell you which AI fits, set it up for your whole team, and connect it to the tools you already have.",
      original: {
        headingLead: "We were drowning in AI tools,",
        headingAccent: "too.",
      },
    },
    story: {
      eyebrow: "How we pick",
      heading: "Which AI fits? Three things decide it.",
      intro:
        "This one's good at video. That one's good at writing. And it all changes every month. So we start with you, not the tools.",
      moves: [
        "What you already run. CRM, analytics, ads, email, ERP.",
        "Who's on your team, and what they do all week.",
        "Where customers get stuck, from the first click to the sale.",
      ],
      result: "You get one answer, not a list of 50 tools.",
    },
    covers: {
      eyebrow: "What we set up",
      heading: "The whole team, on the same page.",
      intro:
        "Ten people, ten ways of asking, ten different answers. The fix is pretty boring: write the rules down and save them where everyone can use them.",
      items: [
        {
          title: "Look",
          body: "Everything that touches your customer: marketing, sales, CRM, analytics, ERP.",
        },
        { title: "Pick", body: "The AI that fits the work. Might be one. Might be three." },
        {
          title: "Set up",
          body: "For the whole team, not just the one person who loves this stuff.",
        },
        { title: "Connect", body: "Hooked into the tools you already have." },
        {
          title: "Build",
          body: "Workflows, automations and agents for the work you do every week: reporting, first drafts, lead follow-up.",
        },
      ],
    },
    about: {
      eyebrow: "Who's asking",
      heading: "We use AI all day on real client work.",
      body: "We're Omni Common, run by operators, 15+ years in. We run growth for five companies at once with the same size team we used to have for one, and AI is a big reason why. So we've already made most of the mistakes. A person still checks everything before it goes out.",
    },
    problems: {
      heading: "Sound familiar?",
      items: [
        "You love AI and use it every day. It's starting to feel a bit out of control.",
        "Everyone on the team uses a different tool a different way, and nobody can say which one is best.",
        "None of it talks to your CRM, your ads or your reporting.",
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
          body: "The free stack map: what you run, which AI fits, what to keep or cancel, and the first three things to hook up.",
        },
        {
          title: "Set up",
          body: "We set the AI up for your whole team, connect it to your data, and build each workflow inside the tools you already use.",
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
        body: "Tell us what you run. We'll tell you which AI fits and the first three things to hook up.",
        bullets: [
          "The AI that fits your team",
          "What to keep and what to cancel",
          "The first three things to hook up",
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
        "List your marketing and sales tools. We'll reply within a week with which AI fits and the first three things to hook up.",
      messageLabel: "Your marketing and sales tools",
      messagePlaceholder: "CRM, email, ads, analytics, and anything else that touches a customer",
      extraLabel: "Which AI tools do you pay for?",
      extraPlaceholder: "ChatGPT, Claude, Gemini, a note-taker...",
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
      headingLead: "Down 30%. Then up 69%.",
      headingAccent: "Here's the plan.",
      description:
        "One client's orders were down 30%. Four dashboards, four different answers, and no plan to turn it around. We built one plan, and one team ran it. A year later, orders were up 69%. For owner-led businesses without a senior marketer: a fractional CMO who owns the plan, and the team to carry it out.",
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
    about: {
      eyebrow: "Who's asking",
      heading: "Run by operators.",
      body: "We're Omni Common, 15+ years in. Before this, we took an online marketplace from $1M to $20M with no outside money. Now we build the plan and run it for other companies: a fractional CMO who owns the plan and the number, and a team that does the work. Already have a marketing person? Great. We fill in around them.",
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
      extraLabel: "What are you working on right now?",
      extraPlaceholder: "The thing that's on your mind this quarter",
    },
  },
];

export function getOffer(slug: string): Offer | undefined {
  return offers.find((o) => o.slug === slug);
}

import type { Metadata } from "next";
import { Footer } from "@/components/footer";

/* ──────────────────────────────────────────────────────────────────────────────
   DRAFT — not legal advice and not approved for launch.
   Everything in [square brackets] is a placeholder that needs a real answer.
   While IS_DRAFT is true the page shows a draft banner and asks search engines
   not to index it. Set it to false only after the text has been reviewed.
   ────────────────────────────────────────────────────────────────────────── */

const IS_DRAFT = true;

const PAGE_PATH = "/privacy/";
const PAGE_TITLE = "Privacy Policy";
const PAGE_DESCRIPTION =
  "What Omni Common collects through omnicommon.com, how we use it, who we share it with and the choices you have, including for phone numbers and text messages.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  ...(IS_DRAFT ? { robots: { index: false, follow: false } } : {}),
};

const EFFECTIVE_DATE = "[effective date]";
const LEGAL_NAME = "[legal entity name]";
const MAILING_ADDRESS = "[mailing address]";
const PRIVACY_EMAIL = "contact@omnicommon.com";

type Block = { type: "p"; text: string } | { type: "ul"; items: string[] };
type Section = { id: string; heading: string; blocks: Block[] };

const INTRO =
  `This policy explains what Omni Common (${LEGAL_NAME}, "Omni Common", "we", "us") collects when you visit omnicommon.com, fill in one of our forms or ask to join our AI & Business Growth community, and what we do with it.`;

const SECTIONS: Section[] = [
  {
    id: "what-we-collect",
    heading: "What we collect",
    blocks: [
      { type: "p", text: "Information you give us:" },
      {
        type: "ul",
        items: [
          "Contact forms: your name, email address, an optional phone number and whatever you write in your message.",
          "Community requests: your first and last name, work email, company, role, an optional cell phone number, your answer to our question about what you're trying to solve with AI and, if you tick the box, your consent to receive text messages.",
          "Anything else you choose to send us by email or on a call.",
        ],
      },
      { type: "p", text: "Information collected automatically when you use the site:" },
      {
        type: "ul",
        items: [
          "Usage data such as the pages you view, the page that referred you, your approximate location based on IP address, and your browser and device type.",
          "Cookies and similar identifiers set by the analytics and advertising tools listed below.",
        ],
      },
    ],
  },
  {
    id: "how-we-use-it",
    heading: "How we use it",
    blocks: [
      {
        type: "ul",
        items: [
          "To reply to you and talk about working together.",
          "To review requests to join the AI & Business Growth community and, if a request is approved, to email an invitation.",
          "To run the community, including removing members who break its ground rules.",
          "To send updates about Omni Common by email. You can unsubscribe from marketing emails at any time.",
          "To understand how the site is used, measure our advertising and improve both.",
          "To keep the site secure and meet our legal obligations.",
        ],
      },
    ],
  },
  {
    id: "phone-numbers-and-texts",
    heading: "Phone numbers and text messages",
    blocks: [
      {
        type: "p",
        text: "A phone number is optional on every form. If you give us one, we may call it about your request or your work with us.",
      },
      {
        type: "p",
        text: "We only send you text messages if you separately opt in, for example by ticking the texting box on the community request form. Opting in is never a condition of joining the community or of buying anything from us.",
      },
      {
        type: "ul",
        items: [
          "What we send: updates about the AI & Business Growth community and related Omni Common news. Message frequency varies.",
          "Cost: message and data rates may apply, depending on your mobile plan.",
          `Opting out: reply STOP to any text and we will stop. Reply HELP for help, or email ${PRIVACY_EMAIL}.`,
          "We do not sell your phone number. We do not share mobile phone numbers, text messaging opt-in data or consent with third parties or affiliates for their own marketing or promotional purposes.",
          "We share phone numbers only with the service providers that store our contact records or deliver messages on our behalf, and only so they can do that for us.",
          "Mobile carriers are not liable for delayed or undelivered messages.",
        ],
      },
    ],
  },
  {
    id: "who-we-share-it-with",
    heading: "Who we share it with",
    blocks: [
      {
        type: "p",
        text: "We do not sell personal information. We share it with companies that help us run the business, and only as far as they need it to do that work:",
      },
      {
        type: "ul",
        items: [
          "HubSpot, which stores our contact records and form submissions.",
          "Netlify, which hosts the site and handles some form submissions.",
          "Google Analytics, which measures how the site is used.",
          "OpenAI, whose advertising pixel measures results from our ads on ChatGPT.",
          "Apollo, which we use for sales outreach. [Confirm whether community requests are synced to Apollo, and remove this line if they are not.]",
          "Slack, which hosts the AI & Business Growth community. If your request is approved, we use your work email to send the invitation, and Slack's own privacy policy applies once you join.",
          "[Text messaging provider, once one is chosen.]",
        ],
      },
      {
        type: "p",
        text: "We may also share information when the law requires it, to protect our rights or the safety of others, or as part of a merger or sale of the business.",
      },
    ],
  },
  {
    id: "cookies",
    heading: "Cookies and analytics",
    blocks: [
      {
        type: "p",
        text: "The site uses cookies and similar technologies from Google Analytics, the OpenAI advertising pixel and HubSpot to recognize repeat visits and measure what's working. You can block or delete cookies in your browser settings. The site will still work.",
      },
      {
        type: "p",
        text: "[Confirm whether the site honors Global Privacy Control or other opt-out signals, and whether a cookie banner is needed for the regions you serve.]",
      },
    ],
  },
  {
    id: "retention",
    heading: "How long we keep it",
    blocks: [
      {
        type: "p",
        text: "We keep contact records for as long as we have a relationship with you or a business reason to keep them, then delete or anonymize them. [Set specific periods, for example how long a declined community request is kept.] You can ask us to delete your information sooner.",
      },
    ],
  },
  {
    id: "your-choices",
    heading: "Your choices",
    blocks: [
      {
        type: "ul",
        items: [
          `Ask what we hold about you, or ask us to correct or delete it, by emailing ${PRIVACY_EMAIL}.`,
          "Unsubscribe from marketing emails with the link in any of them.",
          "Stop text messages by replying STOP.",
          "Leave the community at any time, or ask us to remove you.",
        ],
      },
      {
        type: "p",
        text: "Depending on where you live, you may have additional rights under local privacy law. We will not treat you differently for using them. [Have counsel confirm which state or international laws apply.]",
      },
    ],
  },
  {
    id: "children",
    heading: "Children",
    blocks: [
      {
        type: "p",
        text: "The site and the community are for businesses and the people who run them. We do not knowingly collect information from anyone under 18.",
      },
    ],
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    blocks: [
      {
        type: "p",
        text: "If we change this policy we will post the new version here and update the effective date. If a change is significant, we will tell you by email when we have your address.",
      },
    ],
  },
  {
    id: "contact",
    heading: "Contact us",
    blocks: [
      {
        type: "p",
        text: `Questions or requests: ${PRIVACY_EMAIL}. ${LEGAL_NAME}, ${MAILING_ADDRESS}.`,
      },
    ],
  },
];

const EYEBROW = "font-ui text-xs font-semibold uppercase leading-4 tracking-[0.25em]";

export default function PrivacyPage() {
  return (
    <>
      <main className="min-h-screen bg-background pt-32 md:pt-40">
        <div className="site-container px-6 pb-24 md:px-8 md:pb-32 lg:px-[60px]">
          <div className="max-w-[760px]">
            {IS_DRAFT && (
              <p className="mb-8 rounded-xl border border-dashed border-(--teal)/40 bg-(--surface) px-4 py-3 font-ui text-[13px] leading-5 font-semibold text-(--teal)">
                Draft for review. Not yet approved, and anything in [square brackets] still needs
                an answer.
              </p>
            )}

            <p className={`${EYEBROW} text-(--teal)`}>Privacy</p>
            <h1 className="mt-3 font-heading text-5xl leading-[1] font-bold tracking-tighter text-foreground md:text-6xl lg:text-[72px]">
              Privacy Policy<span className="text-(--teal)">.</span>
            </h1>
            <p className="mt-6 font-ui text-sm leading-5 text-(--foreground-subtle)">
              Effective {EFFECTIVE_DATE}
            </p>
            <p className="mt-6 font-body text-base leading-[1.6] text-(--foreground-secondary) md:text-[17px] md:leading-[26px]">
              {INTRO}
            </p>

            {SECTIONS.map((section) => (
              <section key={section.id} id={section.id} className="mt-12 scroll-mt-28 md:mt-14">
                <h2 className="font-heading text-2xl leading-[1.2] font-bold tracking-[-0.01em] text-foreground md:text-[28px]">
                  {section.heading}
                </h2>
                {section.blocks.map((block, i) =>
                  block.type === "p" ? (
                    <p
                      key={i}
                      className="mt-4 font-body text-base leading-[1.6] text-(--foreground-secondary)"
                    >
                      {block.text}
                    </p>
                  ) : (
                    <ul key={i} className="cs-bullets font-body text-base leading-[1.6]">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

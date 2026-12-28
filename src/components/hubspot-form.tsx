import Script from "next/script";

/* Same HubSpot account and embed pattern as the footer "Let's Chat" form.
   Each form needs its own form ID from HubSpot. */
const HUBSPOT_PORTAL_ID = "247696752";
const HUBSPOT_REGION = "na2";

export function HubSpotForm({ formId }: { formId: string }) {
  return (
    <>
      <Script
        src={`https://js-${HUBSPOT_REGION}.hsforms.net/forms/embed/${HUBSPOT_PORTAL_ID}.js`}
        strategy="afterInteractive"
      />
      <div
        className="hs-form-frame"
        data-region={HUBSPOT_REGION}
        data-form-id={formId}
        data-portal-id={HUBSPOT_PORTAL_ID}
      />
    </>
  );
}

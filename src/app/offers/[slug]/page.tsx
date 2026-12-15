import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OfferLanding from "@/components/offer-landing";
import { getOffer, offers } from "@/data/offers";

export function generateStaticParams() {
  return offers.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) return {};
  const path = `/offers/${offer.slug}/`;
  return {
    title: offer.meta.title,
    description: offer.meta.description,
    alternates: { canonical: path },
    // Test pages for the outbound sprint: reachable by link, kept out of search
    // and the sitemap until an offer is promoted to a permanent page.
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      url: path,
      siteName: "Omni Common",
      title: offer.meta.title,
      description: offer.meta.description,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) notFound();
  return <OfferLanding offer={offer} />;
}

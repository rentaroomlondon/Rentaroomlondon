import { notFound } from "next/navigation";
import Client from "./client";
import ListingSchema from "./component/ListingSchema";

// Cache each listing page after its first visit (ISR, refresh every 5 hours) instead of rendering it on every request
export const revalidate = 18000;
export async function generateStaticParams() {
  return [];
}

// 🔥 Fetch Listing (ISR for SEO + performance)
const getListing = async (slug) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/listings/${slug}`,
      {
        next: { revalidate: 18000 }, // Refresh at most every 5 hours
      }
    );

    if (!res.ok) return null;

    const data = await res.json();
    return data.listing;
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
};

// 🔥 SEO METADATA
export async function generateMetadata({ params }) {
  const { slug } = await params;

  const listing = await getListing(slug);

  const baseUrl = "https://rentaroomlondon.co.uk";

  // ❌ Not found → noindex
  if (!listing) {
    return {
      title: "Listing Not Found | Rent a Room London",
      description: "This property is not available.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  // 🔥 Dynamic Fields
  const city = listing.location?.city || "London";
  const postcode = listing.location?.postcode || "";
  const roomType = listing.roomType || "room";

  const url = `${baseUrl}/listings/${slug}`;

  const image =
    listing.images?.[0] ||
    `${baseUrl}/default-property.jpg`;

  // 🔥 Smart Description
  const generatedDescription = listing.description
    ? `${listing.description.slice(0, 120)}... ${roomType} in ${city}. £${listing.monthlyPrice}/month. Book now.`
    : `${roomType} for rent in ${city}. £${listing.monthlyPrice}/month. Fully furnished property in London.`;

  // 🔥 SEO Title (HIGH CTR)
  const title = listing.metaTitle?.trim()
    || `${listing.title} in ${city} ${postcode} | £${listing.monthlyPrice} PCM`;
  const description = listing.metaDescription?.trim() || generatedDescription;

  return {
    metadataBase: new URL(baseUrl),

    title,
    description,

    // ✅ Canonical
    alternates: {
      canonical: url,
    },

    // ✅ Robots
    robots: {
      index: listing.indexable !== false,
      follow: true,
    },

    // ✅ OpenGraph
    openGraph: {
      title,
      description,
      url,
      siteName: "RENTAROOMLONDON",
      type: "article",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: listing.title,
        },
      ],
    },

    // ✅ Twitter
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },

    // ⚠️ Optional (low impact but safe)
    keywords: [
      listing.title,
      "rooms for rent London",
      `${roomType} in ${city}`,
      `cheap ${roomType} London`,
    ],
  };
}

// 🔥 PAGE (SSR)
const Page = async ({ params }) => {
  const { slug } = await params;

  const listing = await getListing(slug);

  if (!listing) return notFound();

  return (
    <>
      {/* ✅ Structured Data (clean & separate) */}
      <ListingSchema listing={listing} />

      {/* UI */}
      <Client listing={listing} />
    </>
  );
};

export default Page;
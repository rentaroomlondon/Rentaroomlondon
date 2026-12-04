import { getDirectoryAreaPages, getDirectorySeoPages } from "./rent-room-london-uk/directory-route";

// Rebuild the sitemap at most once an hour instead of on every crawler hit
export const revalidate = 3600;

export default async function sitemap() {
  const baseUrl = "https://rentaroomlondon.co.uk";

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings`, {
      next: { revalidate: 3600 },
    });

    const data = await res.json();
    const properties = data.listings || [];

    const propertyUrls = properties
      .filter((p) => p.slug && p.indexable !== false)
      .map((p) => {
        const modifiedAt = p.updatedAt || p.createdAt;
        const parsedModifiedAt = modifiedAt ? new Date(modifiedAt) : null;

        return {
          url: `${baseUrl}/listings/${p.slug}`,
          ...(parsedModifiedAt && !Number.isNaN(parsedModifiedAt.getTime())
            ? { lastModified: parsedModifiedAt }
            : {}),
        };
      });

    // 📝 BLOG POSTS
    let blogUrls = [];
    try {
      const blogRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs`, {
        next: { revalidate: 3600 },
      });
      const blogData = await blogRes.json();
      const blogs = blogData.blogs || blogData.data || [];
      blogUrls = blogs
        .filter((b) => b.slug)
        .map((b) => ({
          url: `${baseUrl}/${b.slug}`,
          lastModified: new Date(b.updatedAt || b.createdAt || Date.now()),
          changeFrequency: "weekly",
          priority: 0.7,
        }));
    } catch (blogErr) {
      console.error("Sitemap blog fetch error:", blogErr);
    }

    return [
      // 🏠 HOME
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 1,
      },

      // 📄 STATIC PAGES (your missing URLs)
      {
        url: `${baseUrl}/find-a-room`,
        lastModified: new Date(),
        priority: 0.9,
      },
      {
        url: `${baseUrl}/how-it-works`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/why-choose-us`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/faqs`,
        lastModified: new Date(),
        priority: 0.7,
      },
      {
        url: `${baseUrl}/contact-us`,
        lastModified: new Date(),
        priority: 0.7,
      },
      {
        url: `${baseUrl}/privacy-policy`,
        lastModified: new Date(),
        priority: 0.5,
      },
      {
        url: `${baseUrl}/blog-rooms-to-rent-london`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      },
      {
        url: `${baseUrl}/rent-room-london-uk`,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.8,
      },
      ...getDirectorySeoPages().map(({ path }) => ({
        url: `${baseUrl}${path}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.75,
      })),
      ...getDirectoryAreaPages().map(({ path }) => ({
        url: `${baseUrl}${path}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.75,
      })),

      // 🏠 YOUR LISTED STATIC PROPERTY PAGES
      {
        url: `${baseUrl}/rental-rooms-students-harrow-ha1-bills-included`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/rental-rooms-students-cricklewood-uk`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/rooms-rent-harlesden-nw10-bills-included`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/shared-rental-rooms-kingsbury-london-nw9`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/rooms-rental-nw6-west-hampstead-london`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/cheap-rental-rooms-hendon-nw4-london`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/affordable-rental-rooms-se18-plumstead-bills-included`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/rental-rooms-eltham-london-se9-bills-included`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/best-rental-rooms-greenwich-university-se10-london`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/stockwell-sw9-student-housing-bills-included`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/birmingham-city-centre-student-housing-bills-included`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/affordable-double-rooms-rental-uk`,
        lastModified: new Date(),
        priority: 0.8,
      },
      {
        url: `${baseUrl}/affordable-rental-room-uk`,
        lastModified: new Date(),
        priority: 0.8,
      },

      // 🔥 DYNAMIC PROPERTY PAGES
      ...propertyUrls,

      // 📝 DYNAMIC BLOG POSTS
      ...blogUrls,
    ];
  } catch (error) {
    console.error("Sitemap Error:", error);

    return [
      {
        url: baseUrl,
        lastModified: new Date(),
      },
    ];
  }
}

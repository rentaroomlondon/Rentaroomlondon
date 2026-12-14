/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  reactStrictMode: true,
  swcMinify: true,
  compress: true,
  poweredByHeader: false,

  // ✅ Remove console in production
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // ✅ IMAGES (ONLY Cloudinary)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
        port: "",
        pathname: "/**",
      },
    ],
    minimumCacheTTL: 31536000,
  },

  // ✅ 301 REDIRECTS (VERY IMPORTANT)
  async redirects() {
    return [
      {
        source: "/about-us",
        destination: "/affordable-rental-room-uk", // 👈 change if your new slug is different
        permanent: true, // ✅ 301
      },
      {
        source: "/contact-us",
        destination: "/contact-london-rental-room-uk", // 👈 change if your new slug is different
        permanent: true, // ✅ 301
      },
      {
        source: "/east-ham-e6-properties-rent-bills-included",
        destination: "/room-rent-east-ham-e6-rent-bills-included", // 👈 change if your new slug is different
        permanent: true, // ✅ 301
      },
      {
        source: "/find-a-room",
        destination: "/rent-room-london-uk",
        permanent: true, // ✅ 301
      }
    ];
  },

  // ✅ SECURITY HEADERS
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "geolocation=(self), camera=(self), clipboard-read=(self), clipboard-write=(self), web-share=(self \"https://www.youtube-nocookie.com\"), fullscreen=(self \"https://www.youtube-nocookie.com\"), autoplay=(self \"https://www.youtube-nocookie.com\")",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
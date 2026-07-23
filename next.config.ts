import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

function configuredOrigin(value: string | undefined) {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

const umamiOrigin = configuredOrigin(process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL);
const calendlyOrigin = configuredOrigin(process.env.NEXT_PUBLIC_CALENDLY_URL);
const scriptSources = [
  "'self'",
  "'unsafe-inline'",
  "https://challenges.cloudflare.com",
  umamiOrigin,
]
  .filter(Boolean)
  .join(" ");
const connectSources = [
  "'self'",
  "https://challenges.cloudflare.com",
  umamiOrigin,
]
  .filter(Boolean)
  .join(" ");
const frameSources = [
  "'self'",
  "https://challenges.cloudflare.com",
  "https://www.youtube-nocookie.com",
  "https://platform.twitter.com",
  "https://www.linkedin.com",
  "https://calendly.com",
  calendlyOrigin,
]
  .filter(Boolean)
  .join(" ");
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src ${scriptSources}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src ${connectSources}`,
  `frame-src ${frameSources}`,
  "worker-src 'self' blob:",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      {
        source: "/cms-api/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
    ];
  },
};

const payloadNextConfig = withPayload(nextConfig);
const payloadHeaders = payloadNextConfig.headers;

export default {
  ...payloadNextConfig,
  async headers() {
    const configuredHeaders = payloadHeaders ? await payloadHeaders() : [];
    return configuredHeaders.map((rule) => {
      const payloadClientHints =
        rule.source === "/:path*" &&
        rule.headers.some((header) => header.key === "Accept-CH");
      return payloadClientHints ? { ...rule, source: "/admin/:path*" } : rule;
    });
  },
} satisfies NextConfig;

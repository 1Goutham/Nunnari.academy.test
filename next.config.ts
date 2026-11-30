import type { NextConfig } from "next";

// Old static-site URLs → new routes (keeps shared links and search results working)
const legacy: Record<string, string> = {
  "/index.html": "/",
  "/explore.html": "/explore",
  "/programs.html": "/programs",
  "/recorded-programme.html": "/programs/genai-essentials",
  "/regular-programme.html": "/programs/ai-engineering",
  "/premium-programme.html": "/programs/advanced-genai-leadership",
  "/partner-institutions.html": "/partner/institutions",
  "/partner-corporates.html": "/partner/corporates",
  "/help.html": "/help",
  "/terms.html": "/terms",
  "/privacy.html": "/privacy",
  "/refund.html": "/refund",
  "/workshops": "/explore",
  "/courses": "/programs",
  // program pages took keyword URLs
  "/programs/recorded": "/programs/genai-essentials",
  "/programs/regular": "/programs/ai-engineering",
  "/programs/premium": "/programs/advanced-genai-leadership",
  // the programs were renamed (GenAI Essentials, AI Engineering, Advanced GenAI & Leadership)
  "/programs/ai-essentials": "/programs/genai-essentials",
  "/programs/applied-ai": "/programs/ai-engineering",
  "/programs/advanced-ai-leadership": "/programs/advanced-genai-leadership",
};

/*
 * Security headers, sent with every response.
 * The CSP allows only what the site loads: its own files, the YouTube player and its thumbnails,
 * and Google Analytics (components/Analytics.tsx).
 * Scripts and styles keep 'unsafe-inline' because the pages are static (no per-request nonce) and Next.js
 * inlines its page data. When a third-party script is added (analytics, a chat widget), list its origin here.
 */
const isDev = process.env.NODE_ENV === "development";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self' data:",
  `connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com${isDev ? " ws: wss:" : ""}`,
  "frame-src https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");
const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 90] },
  async redirects() {
    return Object.entries(legacy).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // 30 days, not "immutable": these file names carry no content hash (netlify.toml sets the same on Netlify's CDN)
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
    ];
  },
};

export default nextConfig;

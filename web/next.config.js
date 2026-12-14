// Baseline security headers. HSTS is terminated at Traefik (edge), not here.
// CSP is intentionally omitted for now: the inline JSON-LD + Next's hydration
// inline scripts would require a nonce/hash pass — a separate, careful change.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Produce a self-contained build for a small Docker runtime image (matches the
  // Nivora family convention; runner runs `node server.js`).
  output: "standalone",
  // Don't advertise the framework.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

module.exports = nextConfig;

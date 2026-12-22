import type { NextConfig } from "next";
import path from "node:path";

// Scripts run only from this site, so injected markup can't load a wallet
// drainer. Next's own inline scripts need 'unsafe-inline', and its dev server
// 'unsafe-eval'. Images, fonts and connections stay open: wallets, RPCs and
// IPFS gateways vary by deployment.
const csp = [
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // No other site may frame the app and trick someone into clicking Buy.
  "frame-ancestors 'none'",
].join("; ");

const config: NextConfig = {
  // A self-contained server bundle, so the Docker image needs no node_modules.
  output: "standalone",
  // The app imports the SDK from the monorepo, so trace files from its root.
  outputFileTracingRoot: path.join(__dirname, ".."),
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  // The create page used to live at /launch; keep old links working.
  async redirects() {
    return [{ source: "/launch", destination: "/create", permanent: true }];
  },
};

export default config;

import type { NextConfig } from 'next';

// Sub-path the site is served from. GitHub Pages project sites live at
// https://<owner>.github.io/<repo>/, so CI sets PAGES_BASE_PATH (e.g. "/chaaya-neer")
// from actions/configure-pages. Locally it is empty and the site runs at "/".
const basePath = process.env.PAGES_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Emit a fully static site to out/ (GitHub Pages can only serve static files).
  output: 'export',
  basePath,
  // No Next.js image server on a static host.
  images: { unoptimized: true },
  // Expose the base path to client code so plain <img src> URLs can be prefixed
  // (Next.js only prefixes basePath on its own <Link>, <Image> and metadata).
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;

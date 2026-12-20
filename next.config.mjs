// Static export so it works on GitHub Pages or Vercel.
// For GitHub Pages at /Personal-Portfolio-Website/, build with:
//   BASE_PATH=/Personal-Portfolio-Website npm run build
const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;

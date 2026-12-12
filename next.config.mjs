/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // No image assets are shipped in this branch, so skip the image optimizer.
  images: { unoptimized: true },
};

export default nextConfig;

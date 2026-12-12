/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

// In local `next dev`, expose the Cloudflare bindings (D1, etc.) through
// getRequestContext(), backed by a local Miniflare instance.
if (process.env.NODE_ENV === 'development') {
  const { setupDevPlatform } = await import('@cloudflare/next-on-pages/next-dev');
  await setupDevPlatform();
}

export default nextConfig;

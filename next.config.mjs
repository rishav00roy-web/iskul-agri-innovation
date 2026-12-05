/** @type {import('next').NextConfig} */
const nextConfig = {
  // No `output: "export"`: the chat assistant needs a server route (app/api/chat).
  // Every other page is still pre-rendered at build time and served as static files.
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;

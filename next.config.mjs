/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static site in ./out
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // No `output: "export"`: the chat assistant needs a server route (app/api/chat).
  // Every other page is still pre-rendered at build time and served as static files.
  trailingSlash: true,
  images: { unoptimized: true },
  // Dashboards (sample figures) and the closed investor, trainer and farmer forms were removed on 8 Dec 2026.
  async redirects() {
    return [
      { source: "/dashboards/:path*", destination: "/", permanent: false },
      { source: "/register/investor/", destination: "/investment/", permanent: false },
      { source: "/register/trainer/", destination: "/partners/", permanent: false },
      { source: "/register/farmer/", destination: "/partners/#farmers", permanent: false },
      { source: "/register/registered/", destination: "/register/", permanent: false },
    ];
  },
};
export default nextConfig;

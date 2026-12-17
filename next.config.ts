import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is fully static. cacheComponents stays off because it keeps visited pages
  // hidden in the DOM, and the scroll behaviours look up #hero, #end and "main > *".
  cacheComponents: false,
};

export default nextConfig;

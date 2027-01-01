import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The two Pre-IELTS grammar lists became one page.
  redirects: async () => [{ source: "/pre-ielts/practise/grammar", destination: "/pre-ielts/grammar", permanent: true }],
};

export default nextConfig;

import type { NextConfig } from "next";
import { siteOrigin } from "./lib/site";

const pageSection = ":section(about|blog|calculator|careers|commercial|contact|disciplines|experience-center|hospitality|privacy|projects|residential|terms)";

const nextConfig: NextConfig = {
  output: "standalone",
  trailingSlash: true,
  async headers() {
    return [
      { source: "/", headers: [{ key: "Link", value: `<${siteOrigin}/>; rel="canonical"` }] },
      {
        source: `/${pageSection}`,
        headers: [{ key: "Link", value: `<${siteOrigin}/:section/>; rel="canonical"` }],
      },
      {
        source: `/${pageSection}/:rest+`,
        headers: [{ key: "Link", value: `<${siteOrigin}/:section/:rest*/>; rel="canonical"` }],
      },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/work",
        destination: "/projects",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

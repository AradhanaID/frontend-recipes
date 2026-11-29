import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // The UI package ships TypeScript source, so Next compiles it as part of the app.
  transpilePackages: ["@frontend-recipes/ui"],
};

const withMDX = createMDX({});

export default withMDX(nextConfig);

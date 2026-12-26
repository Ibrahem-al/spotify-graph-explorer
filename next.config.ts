import type { NextConfig } from "next";

const NON_RUNTIME_EXCLUDES = [
  "./Spotify Music Graph in Neo4j (1).html",
  "./Untitled",
  "./design-system/**",
  "./tests/**",
  "./scripts/**",
  "./PLAN.md",
  "./prompt.md",
  "./timing.py",
];

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  transpilePackages: ["@neo4j-nvl/react", "@neo4j-nvl/base"],
  // Exclude non-runtime repo files from serverless function traces while keeping
  // public/csvs/** available for /api/assignment/csv-preview.
  outputFileTracingExcludes: {
    "*": NON_RUNTIME_EXCLUDES,
  },
};

export default nextConfig;

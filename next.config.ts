import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  // Ganti 'non_ai_learning_path' dengan nama repository GitHub kamu
  basePath: isGitHubPages ? "/non_ai_learning_path" : "",
  assetPrefix: isGitHubPages ? "/non_ai_learning_path/" : "",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;

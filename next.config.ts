import type { NextConfig } from "next";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const explicitBasePath = process.env.BASE_PATH?.trim();
const normalizedExplicitBasePath = explicitBasePath
  ? `/${explicitBasePath.replace(/^\/+|\/+$/g, "")}`
  : "";
const inferredGitHubPagesBasePath =
  process.env.GITHUB_ACTIONS === "true" &&
  repositoryName !== "" &&
  !repositoryName.endsWith(".github.io")
    ? `/${repositoryName}`
    : "";
const basePath = normalizedExplicitBasePath || inferredGitHubPagesBasePath;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: process.cwd(),
  ...(basePath
    ? {
        basePath,
        assetPrefix: basePath,
      }
    : {}),
};

export default nextConfig;

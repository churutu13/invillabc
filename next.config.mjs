/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  output: isGithubPages ? "export" : undefined,
  basePath: isGithubPages ? "/invillabc" : undefined,
  assetPrefix: isGithubPages ? "/invillabc/" : undefined,
  images: {
    unoptimized: isGithubPages
  }
};

export default nextConfig;

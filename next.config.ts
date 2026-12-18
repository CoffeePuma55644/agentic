import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  experimental: {
    agentUpgrade: "latest",
    requestInsights: true,
    agentFeedback: true,
    turbopackRustReactCompiler: true
  }
}

export default nextConfig

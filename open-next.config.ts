import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

const config = {
  // Prebuilt pages are served from the deployed files. Nothing uses timed revalidation, so no storage is needed.
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache, enableCacheInterception: true }),
  buildCommand: "pnpm exec next build",
};

export default config;

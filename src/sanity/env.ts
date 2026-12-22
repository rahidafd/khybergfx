// Sanity connection. Until Rahid creates the project (docs/sanity-setup.md),
// the project ID is empty, the blog shows its empty state and /admin shows
// setup steps. Nothing calls the network without an ID.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = "2026-12-01";
export const isSanityConfigured = /^[a-z0-9-]+$/.test(projectId);

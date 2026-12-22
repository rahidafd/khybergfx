import { isSanityConfigured } from "@/sanity/env";
import Studio from "./Studio";

export { metadata, viewport } from "next-sanity/studio";

// The Studio for the blog. Without a project ID it shows the setup steps
// instead of loading the Studio (see docs/sanity-setup.md).
export default function AdminPage() {
  if (!isSanityConfigured) {
    return (
      <main style={{ maxWidth: 640, margin: "64px auto", padding: "0 20px", fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
        <h1>The blog admin is not connected yet</h1>
        <p>
          Create a free Sanity project, then set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> (and, if you
          changed it, <code>NEXT_PUBLIC_SANITY_DATASET</code>) in the site settings. The steps are in{" "}
          <code>docs/sanity-setup.md</code>.
        </p>
      </main>
    );
  }
  return <Studio />;
}

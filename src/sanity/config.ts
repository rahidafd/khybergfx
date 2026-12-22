import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./env";
import { schemaTypes } from "./schemaTypes";

// The Studio is embedded at /admin (src/app/admin).
export default defineConfig({
  name: "khyber-graphics",
  title: "Khyber Graphics",
  basePath: "/admin",
  projectId,
  dataset,
  plugins: [structureTool(), visionTool({ defaultApiVersion: apiVersion })],
  schema: { types: schemaTypes },
});

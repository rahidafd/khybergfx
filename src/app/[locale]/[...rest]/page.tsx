import { notFound } from "next/navigation";

// Unknown paths under /en or /ur show the localized not-found page.
export default function CatchAll() {
  notFound();
}

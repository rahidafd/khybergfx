import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip Next internals, metadata routes and any file with an extension.
  matcher: "/((?!api|admin|_next|_vercel|sitemap.xml|robots.txt|.*\\..*).*)",
};

// A separate root layout from the language pages: the Studio brings its own styles.
// The utility classes are for the style linter; the <style> tag does the work here
// because the site's Tailwind stylesheet is not loaded on /admin.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="overflow-x-clip">
      <head>
        <style>{"html, body { margin: 0; overflow-x: clip; }"}</style>
      </head>
      <body className="overflow-x-clip">{children}</body>
    </html>
  );
}

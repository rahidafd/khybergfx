// Title block shared by the inner pages: one h1, one lead sentence.
export function PageHeader({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="container-page pb-8 pt-12 md:pb-12 md:pt-16">
      <h1 className="max-w-[20ch] text-display">{title}</h1>
      {lead ? <p className="mt-5 max-w-[60ch] text-lead text-muted">{lead}</p> : null}
      {children ? <div className="mt-6">{children}</div> : null}
    </header>
  );
}

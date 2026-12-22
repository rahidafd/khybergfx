// Title block shared by the inner pages: one h1, one lead sentence, and an
// optional photo slot (beside the text from 768 px, below it on phones).
export function PageHeader({
  title,
  lead,
  children,
  photo,
}: {
  title: string;
  lead?: string;
  children?: React.ReactNode;
  photo?: React.ReactNode;
}) {
  return (
    <header className="container-page grid items-center gap-8 pb-8 pt-12 md:grid-cols-12 md:gap-12 md:pb-12 md:pt-16">
      <div className={photo ? "md:col-span-7" : "md:col-span-12"}>
        <h1 className="max-w-[20ch] text-display">{title}</h1>
        {lead ? <p className="mt-5 max-w-[60ch] text-lead text-muted">{lead}</p> : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
      {photo ? <div className="md:col-span-5">{photo}</div> : null}
    </header>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-8 sm:mb-10">
      {eyebrow && <p className="mb-2 text-sm font-semibold tracking-wider text-terracotta uppercase">{eyebrow}</p>}
      <h1 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
      {description && <p className="mt-3 max-w-2xl text-base text-ink-soft sm:text-lg">{description}</p>}
      {children}
    </header>
  );
}

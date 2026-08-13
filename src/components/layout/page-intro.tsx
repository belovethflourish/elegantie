export function PageIntro({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="container-page max-w-3xl py-16">
      {kicker && <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">{kicker}</p>}
      <h1 className="mt-2 text-4xl md:text-5xl">{title}</h1>
      <div className="prose-elegantie mt-8 space-y-4 text-sm leading-relaxed text-[#111]/75">{children}</div>
    </article>
  );
}

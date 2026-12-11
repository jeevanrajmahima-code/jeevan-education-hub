export default function PageHeader({ badge, title, highlight, children }) {
  return (
    <div className="animate-fadeUp mx-auto max-w-4xl px-4 pt-12 text-center">
      {badge && (
        <span className="inline-block rounded-full border border-brand/30 bg-brand/10 px-4 py-1 text-xs font-bold tracking-wide text-brand">
          {badge}
        </span>
      )}
      <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
        {title} {highlight && <span className="text-brand">{highlight}</span>}
      </h1>
      {children && (
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">{children}</p>
      )}
    </div>
  );
}

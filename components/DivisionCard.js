import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Icon from "./Icon";

// Big glass card used on Home, Startup and Education pages.
// chips: [{ label, href }]   icons: [{ icon, label }]
export default function DivisionCard({
  title,
  desc,
  href,
  chips,
  icons,
  badge,
  external = false,
  delay = 0,
}) {
  const Title = (
    <>
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-2xl font-extrabold text-gold md:text-3xl">{title}</h3>
        {badge ? (
          <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-black">{badge}</span>
        ) : (
          href && (
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand text-brand">
              <ArrowRight className="h-5 w-5" />
            </span>
          )
        )}
      </div>
      <p className="mt-3 text-lg text-white/90">{desc}</p>
    </>
  );

  return (
    <div
      className="glass glass-hover animate-fadeUp flex flex-col rounded-[2rem] p-6 md:p-8"
      style={{ animationDelay: `${delay}ms` }}
    >
      {href ? (
        external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="block">
            {Title}
          </a>
        ) : (
          <Link href={href} className="block">
            {Title}
          </Link>
        )
      ) : (
        <div>{Title}</div>
      )}

      {chips && (
        <div className="chip-bar mt-6">
          {chips.map((c) => (
            <Link key={c.label} href={c.href}>
              {c.label}
            </Link>
          ))}
        </div>
      )}

      {icons && (
        <div className="mt-6 grid grid-cols-4 gap-2 text-center">
          {icons.map((i) => (
            <div key={i.label} className="flex flex-col items-center gap-2 text-xs text-white/80 md:text-sm">
              <Icon name={i.icon} className="h-8 w-8 text-white/90 md:h-9 md:w-9" />
              {i.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

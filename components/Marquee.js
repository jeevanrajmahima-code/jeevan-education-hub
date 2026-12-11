const gradients = [
  "from-cyan-900 to-slate-900",
  "from-rose-700 to-red-950",
  "from-amber-700 to-stone-900",
  "from-yellow-700 to-neutral-900",
  "from-emerald-800 to-slate-900",
  "from-violet-800 to-slate-900",
];

function Tile({ item, index }) {
  const isVideo = item.src && /\.(mp4|webm)$/i.test(item.src);
  return (
    <div className="mr-4 h-40 w-64 shrink-0 overflow-hidden rounded-xl border border-white/10 md:h-48 md:w-80">
      {item.src ? (
        isVideo ? (
          <video src={item.src} autoPlay muted loop playsInline className="h-full w-full object-cover" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.src} alt={item.label || "media"} className="h-full w-full object-cover" />
        )
      ) : (
        <div
          className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradients[index % gradients.length]}`}
        >
          <span className="rounded-full bg-black/40 px-4 py-1 text-sm text-white/80">
            {item.label || "Your video here"}
          </span>
        </div>
      )}
    </div>
  );
}

export default function Marquee({ items, seconds = 50 }) {
  const list = [...items, ...items]; // doubled for a seamless loop
  return (
    <div className="marquee-wrap relative mx-auto w-full max-w-6xl overflow-hidden rounded-2xl">
      <div className="marquee-track flex w-max" style={{ animationDuration: `${seconds}s` }}>
        {list.map((item, i) => (
          <Tile key={i} item={item} index={i} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#0d0d0d] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#0d0d0d] to-transparent" />
    </div>
  );
}

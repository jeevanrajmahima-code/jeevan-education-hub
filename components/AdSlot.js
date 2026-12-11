// Placeholder for ads.
// Later, after Google AdSense approves your website, replace the inside of this
// component with the AdSense <ins> code. Until then it shows a neat empty box.
export default function AdSlot({ className = "", label = "Advertisement" }) {
  return (
    <div
      className={`flex min-h-[90px] items-center justify-center rounded-2xl border border-dashed border-white/25 bg-white/5 text-xs uppercase tracking-widest text-white/40 ${className}`}
    >
      {label}
    </div>
  );
}

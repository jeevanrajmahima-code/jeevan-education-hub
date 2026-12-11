import Link from "next/link";
import { siteConfig, waLink } from "@/data/content";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 px-4 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="text-lg font-extrabold text-gold">Jeevan Education HUB</p>
          <p className="mt-1 text-sm text-white/60">Learn. Build. Grow.</p>
        </div>

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80">
          <li><Link href="/" className="hover:text-brand">Home</Link></li>
          <li><Link href="/education" className="hover:text-brand">Education</Link></li>
          <li><Link href="/startup" className="hover:text-brand">Startup</Link></li>
          <li><Link href="/projects" className="hover:text-brand">Projects</Link></li>
          <li><Link href="/about" className="hover:text-brand">About</Link></li>
          <li><Link href="/contact" className="hover:text-brand">Contact</Link></li>
        </ul>

        <div className="flex gap-5 text-sm text-white/80">
          <a href={siteConfig.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-brand">YouTube</a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-brand">WhatsApp</a>
          <a href={`mailto:${siteConfig.email}`} className="hover:text-brand">Email</a>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Jeevan Education HUB. All rights reserved.
      </p>
    </footer>
  );
}

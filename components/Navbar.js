"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/education", label: "Education" },
  { href: "/startup", label: "Startup" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <nav className="glass relative flex flex-1 items-center justify-between rounded-full border-brand/80 px-5 py-3 md:flex-none md:px-8" style={{ borderColor: "rgba(245,236,0,0.85)" }}>
          <Link
            href="/"
            className="text-base font-extrabold text-gold md:mr-12 md:text-xl"
            onClick={() => setOpen(false)}
          >
            Jeevan Education HUB
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`transition-colors hover:text-brand ${
                    isActive(l.href) ? "font-bold text-brand" : "text-white/90"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            aria-label="Menu"
            className="md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-7 w-7 text-brand" /> : <Menu className="h-7 w-7 text-white" />}
          </button>
        </nav>

        <Link href="/contact" className="btn-primary hidden md:inline-flex">
          Contact Us
        </Link>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="glass mx-auto mt-3 max-w-7xl rounded-3xl p-5 md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block text-lg ${
                    isActive(l.href) ? "font-bold text-brand" : "text-white/90"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-5 w-full justify-center"
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}

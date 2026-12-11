"use client";

import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import Icon from "./Icon";

export default function ProjectCard({ project, delay = 0 }) {
  const [open, setOpen] = useState(false);
  const p = project;

  const Cta = (
    <>
      {p.cta} <ArrowRight className="h-4 w-4" />
    </>
  );

  return (
    <div
      className="glass glass-hover animate-fadeUp flex flex-col rounded-[2rem] p-5"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-black">
        <Icon name={p.icon} className="h-20 w-20 text-brand/80" />
        <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-xs font-bold text-brand">
          {p.no}
        </span>
        <button
          onClick={() => setOpen(!open)}
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#a98f6a] px-5 py-2 text-white shadow-lg transition hover:scale-105"
        >
          Details
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-black">
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </span>
        </button>
      </div>

      <h3 className="mt-5 text-xl font-extrabold text-gold">
        Project {p.no}- {p.title}
      </h3>
      <p className="mt-3 text-white/90">{p.desc}</p>
      {open && <p className="mt-3 text-sm text-white/70">{p.details}</p>}

      <div className="mt-4 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="rounded-full bg-[#7a6340]/50 px-3 py-1 text-xs font-bold text-brand">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6">
        {p.external ? (
          <a href={p.href} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
            {Cta}
          </a>
        ) : (
          <a href={p.href} className="btn-primary text-sm">
            {Cta}
          </a>
        )}
      </div>
    </div>
  );
}

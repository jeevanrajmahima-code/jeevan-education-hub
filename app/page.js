import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Marquee from "@/components/Marquee";
import DivisionCard from "@/components/DivisionCard";
import { heroMedia, stats } from "@/data/content";

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-12 text-center md:pt-16">
        <h1 className="animate-fadeUp text-5xl font-extrabold leading-tight md:text-7xl">
          Learn. Build. <span className="text-brand">Grow.</span>
        </h1>
        <p
          className="animate-fadeUp mx-auto mt-6 max-w-3xl text-lg font-medium text-white/90 md:text-2xl"
          style={{ animationDelay: "150ms" }}
        >
          Free study resources, expert mentorship and digital solutions - everything you need to learn new skills, build real projects and grow your future.
        </p>

        <div className="animate-fadeUp mt-10" style={{ animationDelay: "300ms" }}>
          <Marquee items={heroMedia} />
        </div>

        <div className="animate-fadeUp mt-10 flex items-center justify-center gap-3" style={{ animationDelay: "450ms" }}>
          <a href="#divisions" className="btn-primary">
            Explore Our Division
          </a>
          <a
            href="#divisions"
            aria-label="Scroll down"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand text-brand transition hover:bg-brand/10"
          >
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Startup first, Education second (as planned) */}
      <section id="divisions" className="mx-auto mt-20 grid max-w-6xl gap-8 px-4 md:grid-cols-2">
        <DivisionCard
          title="Startup"
          desc="Digital Agency, Technology Solutions and Our Own Products."
          href="/startup"
          chips={[
            { label: "Digital Agency", href: "/startup" },
            { label: "Tech & Products", href: "/startup" },
            { label: "Our Projects", href: "/projects" },
          ]}
        />
        <DivisionCard
          title="Education"
          desc="Learning Resources, Mentorship and Academic Guidance for Students."
          href="/education"
          chips={[
            { label: "SSC", href: "/education" },
            { label: "INTER", href: "/education" },
            { label: "Entrance Exam", href: "/education/entrance" },
            { label: "Mentorship", href: "/education/mentorship" },
          ]}
          delay={150}
        />
      </section>

      {/* Highlight: Free PDFs */}
      <section className="mx-auto mt-8 max-w-6xl px-4">
        <Link
          href="/education/free"
          className="glass glass-hover flex flex-col items-center justify-between gap-4 rounded-[2rem] p-6 text-center md:flex-row md:text-left"
        >
          <div>
            <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-black">FREE</span>
            <h3 className="mt-3 text-2xl font-extrabold text-gold">Free PDFs and Videos</h3>
            <p className="mt-1 text-white/80">10th Class and Inter study materials, free for every student.</p>
          </div>
          <span className="btn-primary">
            Open Free Resources <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </section>

      {/* Stats */}
      <section className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-8 px-4 text-center md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-4xl font-extrabold text-brand md:text-5xl">{s.value}</p>
            <p className="mt-2 text-sm font-bold text-white/90">{s.label}</p>
            {s.sub && <p className="text-xs font-bold text-white/70">{s.sub}</p>}
          </div>
        ))}
      </section>
    </>
  );
}
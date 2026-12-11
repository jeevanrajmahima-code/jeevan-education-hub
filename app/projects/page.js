import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { projects, editingVideos } from "@/data/content";
import { PlayCircle } from "lucide-react";

export const metadata = { title: "Projects - Jeevan Education HUB" };

function ytId(url = "") {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader badge="Our Projects" title="Projects" highlight="Portfolio">
        A showcase of the products and solutions we&apos;ve built and are working on.
      </PageHeader>

      <section className="mx-auto mt-12 grid max-w-7xl gap-8 px-4 md:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.no} project={p} delay={i * 150} />
        ))}
      </section>

      {/* Editing portfolio videos */}
      <section id="editing-portfolio" className="mx-auto mt-24 max-w-7xl scroll-mt-28 px-4">
        <h2 className="text-center text-3xl font-extrabold md:text-4xl">
          Editing <span className="text-brand">Portfolio</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-white/70">
          A few of our latest video edits. More coming soon.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {editingVideos.map((v, i) => {
            const id = ytId(v.url);
            const Box = (
              <div className="glass glass-hover overflow-hidden rounded-3xl">
                <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-slate-800 to-black">
                  {id ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt={v.title} className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-sm text-white/50">Your video here</span>
                  )}
                  <PlayCircle className="absolute h-14 w-14 text-white/90 drop-shadow-lg" />
                </div>
                <p className="p-4 font-semibold">{v.title}</p>
              </div>
            );
            return v.url ? (
              <a key={i} href={v.url} target="_blank" rel="noopener noreferrer">
                {Box}
              </a>
            ) : (
              <div key={i}>{Box}</div>
            );
          })}
        </div>
      </section>
    </>
  );
}

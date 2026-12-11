"use client";

import { useEffect, useState } from "react";
import { Folder, FileText, PlayCircle, ArrowLeft, X, ExternalLink } from "lucide-react";
import AdSlot from "./AdSlot";

function youtubeId(url = "") {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

// Generic "folder → folder → files" browser.
// kind = "pdf" or "video".  gate = show an ad before opening a file.
export default function FolderBrowser({ tree, kind = "pdf", gate = true }) {
  const [path, setPath] = useState([]); // list of opened folders
  const [pending, setPending] = useState(null); // file waiting behind the ad
  const [seconds, setSeconds] = useState(5);

  const current = path.length ? path[path.length - 1] : null;
  const nodes = current ? current.children || [] : tree;
  const isFile = (n) => Boolean(n.url);

  useEffect(() => {
    if (!pending) return;
    setSeconds(5);
    const id = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [pending]);

  function openFile(node) {
    if (!gate) {
      window.open(node.url, "_blank", "noopener,noreferrer");
      return;
    }
    setPending(node);
  }

  function continueToFile() {
    window.open(pending.url, "_blank", "noopener,noreferrer");
    setPending(null);
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
        {path.length > 0 && (
          <button
            onClick={() => setPath(path.slice(0, -1))}
            className="mr-2 inline-flex items-center gap-1 rounded-full border border-brand/60 px-3 py-1 text-brand hover:bg-brand/10"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        )}
        <button onClick={() => setPath([])} className={path.length ? "text-white/60 hover:text-brand" : "font-bold text-brand"}>
          All
        </button>
        {path.map((p, i) => (
          <span key={i} className="flex items-center gap-2">
            <span className="text-white/30">/</span>
            <button
              onClick={() => setPath(path.slice(0, i + 1))}
              className={i === path.length - 1 ? "font-bold text-brand" : "text-white/60 hover:text-brand"}
            >
              {p.name}
            </button>
          </span>
        ))}
      </div>

      {/* Coming soon folder */}
      {current && current.comingSoon ? (
        <div className="space-y-6">
          <div className="glass rounded-[2rem] p-10 text-center">
            <h3 className="text-3xl font-extrabold text-gold">{current.name}</h3>
            <p className="mt-3 text-xl text-white/80">Coming soon</p>
          </div>
          <AdSlot />
        </div>
      ) : nodes.length === 0 ? (
        <div className="space-y-6">
          <div className="glass rounded-[2rem] p-10 text-center text-white/80">
            Files will be added here soon. Please check back later.
          </div>
          <AdSlot />
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nodes.map((n) => {
              if (isFile(n)) {
                const id = kind === "video" ? youtubeId(n.url) : null;
                return (
                  <button
                    key={n.name}
                    onClick={() => openFile(n)}
                    className="glass glass-hover overflow-hidden rounded-3xl text-left"
                  >
                    {kind === "video" && (
                      <div className="relative aspect-video w-full bg-black/40">
                        {id && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt={n.name} className="h-full w-full object-cover" />
                        )}
                        <PlayCircle className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-lg" />
                      </div>
                    )}
                    <div className="flex items-center gap-3 p-5">
                      {kind === "pdf" && <FileText className="h-7 w-7 shrink-0 text-brand" />}
                      <span className="font-semibold">{n.name}</span>
                    </div>
                  </button>
                );
              }
              return (
                <button
                  key={n.name}
                  onClick={() => setPath([...path, n])}
                  className="glass glass-hover flex items-center gap-4 rounded-3xl p-6 text-left"
                >
                  <Folder className="h-8 w-8 shrink-0 text-brand" />
                  <span className="text-lg font-bold">{n.name}</span>
                </button>
              );
            })}
          </div>
          {path.length > 0 && <AdSlot className="mt-8" />}
        </>
      )}

      {/* Ad before opening a file */}
      {pending && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4">
          <div className="glass relative w-full max-w-lg rounded-[2rem] p-6 text-center">
            <button
              aria-label="Close"
              onClick={() => setPending(null)}
              className="absolute right-4 top-4 text-white/60 hover:text-white"
            >
              <X className="h-6 w-6" />
            </button>
            <p className="text-sm text-white/60">Your {kind === "video" ? "video" : "PDF"} is almost ready</p>
            <h4 className="mt-1 text-xl font-extrabold text-gold">{pending.name}</h4>
            <AdSlot className="mt-5 min-h-[250px]" />
            <button
              onClick={continueToFile}
              disabled={seconds > 0}
              className="btn-primary mt-6 w-full justify-center disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
            >
              {seconds > 0 ? `Please wait ${seconds}s` : kind === "video" ? "Watch on YouTube" : "Open PDF"}
              {seconds === 0 && <ExternalLink className="h-4 w-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

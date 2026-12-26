"use client";

import { useEffect, useRef, useState } from "react";
import { watchUrl } from "@/data/videos";

type Playing = { id: string; start?: number; title: string };

/** One player for the page. The iframe exists only while a film is open. */
export function VideoDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState<Playing | null>(null);

  useEffect(() => {
    const open = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-video]");
      if (!link) return;
      e.preventDefault();
      const { video, start, title } = link.dataset;
      setPlaying({ id: video!, start: start ? Number(start) : undefined, title: title! });
      ref.current?.showModal();
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);

  return (
    <dialog ref={ref} aria-label={playing?.title ?? "Video player"} onClose={() => setPlaying(null)} data-lenis-prevent>
      {playing && (
        <div className="gutter flex h-full flex-col justify-center gap-6 py-6">
          <div className="flex items-center justify-between gap-6">
            <h2 className="display text-xl md:text-3xl">{playing.title}</h2>
            <button type="button" onClick={() => ref.current?.close()} className="label min-h-11 px-2">
              Close
            </button>
          </div>
          <div className="mx-auto aspect-video w-full max-w-[calc((100dvh-12rem)*16/9)] bg-black">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&rel=0${playing.start ? `&start=${playing.start}` : ""}`}
              title={playing.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <a href={watchUrl(playing)} target="_blank" rel="noopener noreferrer" className="label self-center py-3 text-mute hover:text-paper">
            Open on YouTube
          </a>
        </div>
      )}
    </dialog>
  );
}

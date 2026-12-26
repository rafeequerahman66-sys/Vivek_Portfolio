"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { photography } from "@/data/photography";

/** Cross-fades a state change with the browser's view transition, where there is one. */
function crossfade(update: () => void) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) update();
  else document.startViewTransition(() => flushSync(update));
}

export function Photography() {
  const [category, setCategory] = useState(photography[0]);
  const [open, setOpen] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const { photos } = category;
  const photo = photos[open];

  const step = (by: number) => crossfade(() => setOpen((open + by + photos.length) % photos.length));

  return (
    <section id="photography" aria-labelledby="photo-title" className="gutter py-24 md:py-36">
      <h2 id="photo-title" className="display text-[8.6vw] md:text-[9.5vw]">Photography</h2>

      <div role="group" aria-label="Photography categories" className="mt-8 flex flex-wrap gap-x-7 border-b border-line md:mt-12">
        {photography.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c === category}
            onClick={() => crossfade(() => { setCategory(c); setOpen(0); })}
            className="label -mb-px min-h-11 border-b border-transparent text-mute transition-colors hover:text-paper aria-pressed:border-paper aria-pressed:text-paper"
          >
            {c.title}
          </button>
        ))}
      </div>

      {photos.length > 0 ? (
        <ul key={category.id} className="mt-2 columns-2 gap-2 lg:columns-3">
          {photos.map((p, i) => (
            <li key={p.src} className="mb-2 break-inside-avoid">
              <button
                type="button"
                aria-label={`View full screen: ${p.alt}`}
                className="block w-full"
                onClick={() => { setOpen(i); dialog.current?.showModal(); }}
              >
                <span className="shot block rounded-lg" style={{ aspectRatio: `${p.w}/${p.h}` }}>
                  <span className="frame">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="slate relative mt-2 flex aspect-[4/3] flex-col items-center justify-center rounded-lg px-10 text-center md:aspect-[21/9]">
          <p className="display text-[clamp(1.5rem,4vw,4.5rem)]">{category.title}</p>
          <p className="mt-4 text-base text-mute">Photographs coming soon.</p>
        </div>
      )}

      <dialog
        ref={dialog}
        aria-label={`${category.title}, full screen`}
        data-lenis-prevent
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {photo && (
          <div className="flex h-full flex-col">
            <div className="gutter flex h-16 shrink-0 items-center justify-between">
              <p className="label">{category.title}</p>
              <button type="button" onClick={() => dialog.current?.close()} className="label min-h-11 px-2">Close</button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="gutter flex h-20 shrink-0 items-center justify-between gap-4">
              <button type="button" onClick={() => step(-1)} className="label min-h-11 px-2">Previous</button>
              <p className="text-center text-base text-mute" aria-live="polite">{open + 1} of {photos.length}</p>
              <button type="button" onClick={() => step(1)} className="label min-h-11 px-2">Next</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

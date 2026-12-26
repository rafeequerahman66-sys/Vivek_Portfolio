"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";

/** Page-level behaviour: smooth scroll, reveal-on-enter, play-in-view and the cursor. Renders only the cursor. */
export function Motion() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduced ? null : new Lenis({ autoRaf: true, anchors: true, autoToggle: true });

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          reveal.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    const play = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const video = e.target as HTMLVideoElement;
        // play() rejects when the browser blocks autoplay; the poster stays up.
        if (e.isIntersecting) video.play().catch(() => {});
        else video.pause();
      }
    });
    if (!reduced) document.querySelectorAll("video[data-inview]").forEach((el) => play.observe(el));

    const root = document.documentElement;
    const move = (e: PointerEvent) => {
      const el = cursor.current;
      if (!el || e.pointerType !== "mouse") return;
      root.classList.add("has-cursor");
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      el.classList.toggle("over", !!(e.target as Element).closest?.("a, button"));
    };
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (finePointer && !reduced) window.addEventListener("pointermove", move, { passive: true });

    return () => {
      lenis?.destroy();
      reveal.disconnect();
      play.disconnect();
      window.removeEventListener("pointermove", move);
      root.classList.remove("has-cursor");
    };
  }, []);

  return <div ref={cursor} className="cursor" aria-hidden="true" />;
}

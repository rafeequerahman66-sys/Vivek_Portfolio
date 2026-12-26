"use client";

import { useEffect, useRef, useState } from "react";
import { showreel } from "@/data/site";

export function ReelVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) video.pause();
    // React does not write `muted` into the HTML, so some browsers refuse the first autoplay.
    else {
      video.muted = true;
      video.play().catch(() => setPaused(true));
    }
  }, []);

  return (
    <>
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={ref}
          className="hero-video h-full w-full object-cover"
          poster={showreel.poster}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        >
          <source src={showreel.mobile} media="(max-width: 767px)" type="video/mp4" />
          <source src={showreel.desktop} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/25 to-ink/50" />
      </div>
      <button
        type="button"
        className="label hero-late absolute bottom-5 right-[var(--gutter)] z-10 min-h-11 text-mute hover:text-paper"
        onClick={() => {
          const video = ref.current!;
          if (video.paused) video.play();
          else video.pause();
        }}
      >
        {paused ? "Play reel" : "Pause reel"}
      </button>
    </>
  );
}

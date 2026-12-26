"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/data/videos";
import { Still } from "./Still";
import { VideoLink } from "./VideoLink";

/** Pinned full-bleed stage: scrolling cuts from one project to the next. */
export function WorkStage({ projects }: { projects: Video[] }) {
  const section = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = section.current!;
      const progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight)));
      bar.current!.style.transform = `scaleX(${progress})`;
      setIndex(Math.min(projects.length - 1, Math.floor(progress * projects.length)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [projects.length]);

  const goTo = (i: number) => {
    const el = section.current!;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((i + 0.5) / projects.length) * (el.offsetHeight - innerHeight), behavior: "smooth" });
  };

  const next = projects[index + 1];

  return (
    <section ref={section} id="work" aria-labelledby="work-title" className="relative" style={{ height: `${projects.length * 90 + 100}svh` }}>
      <div className="sticky top-0 h-svh p-2">
        <div className="relative h-full overflow-hidden rounded-lg bg-[#111]">
          <h2 id="work-title" className="label absolute inset-x-0 top-[17%] z-10 text-center text-paper/70">
            Selected work
          </h2>

          {projects.map((project, i) => {
            const active = i === index;
            return (
              <article key={project.id} className={active ? "" : "pointer-events-none"}>
                <div
                  className={`absolute inset-0 transition-[opacity,scale] ease-film ${active ? "scale-100 opacity-100 duration-300 [transition-duration:300ms,1400ms]" : "scale-110 opacity-0 duration-300"}`}
                >
                  <Still video={project} sizes="100vw" />
                  <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_30%,#08080899,#08080840_60%,#080808b3)]" />
                </div>
                <VideoLink
                  video={project}
                  onFocus={() => i !== index && goTo(i)}
                  className={`absolute inset-0 pt-[calc(17svh+2rem)] text-center transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`}
                >
                  <h3 className="display px-4 text-[clamp(2.2rem,6.4vw,7.5rem)]">{project.title}</h3>
                  <span className="absolute inset-x-[4%] bottom-32 flex flex-col items-center gap-4 md:bottom-14 md:flex-row md:items-end md:justify-between md:text-left">
                    <span className="text-base leading-snug">
                      {[project.category, project.year].filter(Boolean).join(", ")}
                      {project.role && <span className="block text-paper/75">{project.role}</span>}
                    </span>
                    <span className="label border-b border-paper/50 pb-1">View project</span>
                  </span>
                </VideoLink>
              </article>
            );
          })}

          <div className="pointer-events-none absolute inset-x-0 bottom-12 z-10 text-center">
            {next && (
              <button type="button" onClick={() => goTo(index + 1)} className="label pointer-events-auto min-h-11 px-4">
                <span className="block text-paper/65">Next project</span>
                <span className="mt-1 block">{next.title}</span>
              </button>
            )}
          </div>
          <div className="absolute inset-x-[4%] bottom-5 h-px bg-paper/20" aria-hidden="true">
            <div ref={bar} className="h-full origin-left bg-paper" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

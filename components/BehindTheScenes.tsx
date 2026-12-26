import Image from "next/image";
import { behindTheScenes } from "@/data/photography";
import { SplitText } from "./SplitText";

export function BehindTheScenes() {
  return (
    <section aria-labelledby="bts-title" className="overflow-hidden py-24 md:py-36">
      <h2 id="bts-title" data-reveal className="display gutter mb-10 text-[clamp(1.5rem,3vw,3.4rem)] md:mb-14">
        <SplitText>Behind the scenes</SplitText>
      </h2>
      <ul
        tabIndex={0}
        aria-label="Behind the scenes, scrolls sideways"
        className="bts gutter flex snap-x gap-2 overflow-x-auto [scrollbar-width:none]"
      >
        {behindTheScenes.map((shot, i) => (
          <li key={shot.subject} className={`shrink-0 snap-center ${i % 3 === 1 ? "w-[62vw] md:w-[24vw]" : "w-[78vw] md:w-[38vw]"}`}>
            <figure>
              <div className={`relative h-[70vw] overflow-hidden rounded-lg md:h-[26vw] ${shot.src ? "" : "slate"}`}>
                {shot.src ? (
                  <Image src={shot.src} alt={shot.subject} fill sizes="(min-width: 768px) 38vw, 78vw" className="object-cover" />
                ) : (
                  <span className="display absolute inset-0 flex items-center justify-center px-10 text-center text-[clamp(1.1rem,1.6vw,1.9rem)] text-paper/80">
                    {shot.subject}
                  </span>
                )}
              </div>
              {shot.src && (
                <figcaption className="pt-3 text-base text-mute">
                  {[shot.project ?? shot.subject, shot.role].filter(Boolean).join(", ")}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

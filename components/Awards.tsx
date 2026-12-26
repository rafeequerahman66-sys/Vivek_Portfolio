import { recognition } from "@/data/site";
import { inam } from "@/data/videos";
import { SplitText } from "./SplitText";
import { Still } from "./Still";
import { VideoLink } from "./VideoLink";

export function Awards() {
  return (
    <section aria-labelledby="awards-title" className="gutter py-24 md:py-36">
      <h2 id="awards-title" data-reveal className="display mb-14 text-center text-[clamp(1.7rem,4vw,4.6rem)] md:mb-24">
        <SplitText>Recognition & awards</SplitText>
      </h2>
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-20">
        <VideoLink video={inam} aria-label="Watch Inam" className="block">
          <span className="shot block aspect-[4/3] rounded-lg">
            <span className="frame"><Still video={inam} sizes="(min-width: 768px) 45vw, 100vw" drift /></span>
          </span>
        </VideoLink>
        <div data-reveal>
          <h3 className="display text-[clamp(2.2rem,5vw,5.5rem)]"><SplitText>{inam.title}</SplitText></h3>
          <p className="rise mt-3 text-base text-mute md:text-lg">{inam.category}, {inam.year}. {inam.role}.</p>
          <ul className="mt-10 border-t border-line">
            {recognition.map((r, i) => (
              <li key={r.festival} className="rise border-b border-line py-5" style={{ "--d": `${i * 100}ms` } as React.CSSProperties}>
                <p className="text-xl font-medium">{r.award}</p>
                <p className="mt-1 text-base text-mute">{[r.festival, r.year].filter(Boolean).join(", ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

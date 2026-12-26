import { musicAndShorts } from "@/data/videos";
import { SplitText } from "./SplitText";
import { Still } from "./Still";
import { VideoLink } from "./VideoLink";

const spans = ["md:col-span-6", "md:col-span-3", "md:col-span-3", "md:col-span-5", "md:col-span-7"];

export function MusicVideos() {
  return (
    <section id="music" aria-labelledby="music-title" className="gutter py-24 md:py-36">
      <h2 id="music-title" data-reveal className="display mb-10 text-[clamp(1.5rem,3vw,3.4rem)] md:mb-14">
        <SplitText>Music videos & short films</SplitText>
      </h2>
      <ul className="grid gap-2 md:grid-cols-12">
        {musicAndShorts.map((video, i) => (
          <li key={video.id} data-reveal className={spans[i]}>
            <VideoLink video={video} className="wipe block" style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <span className="shot block h-[62vw] rounded-lg md:h-[40vw] md:max-h-[46rem]">
                <span className="frame">
                  <Still video={video} sizes="(min-width: 768px) 60vw, 100vw" drift />
                  <span className="absolute inset-0 bg-linear-to-b from-ink/75 via-transparent to-ink/60" />
                </span>
                <span className="absolute inset-x-5 top-5 md:inset-x-6 md:top-6">
                  <span className="display block text-[clamp(1.4rem,2.1vw,2.4rem)]">{video.title}</span>
                  <span className="mt-2 block text-base text-paper/85">{[video.category, video.year].filter(Boolean).join(", ")}</span>
                </span>
                <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-6 md:inset-x-6">
                  <span className="max-w-[26ch] text-base leading-snug text-paper/85">{video.role}</span>
                  <span className="label shrink-0">{video.embed === false ? "On YouTube" : "Watch"}</span>
                </span>
              </span>
            </VideoLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

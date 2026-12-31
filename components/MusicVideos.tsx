import Image from "next/image";
import { musicAndShorts, thumbnailUrl } from "@/data/videos";
import { SplitText } from "./SplitText";
import { VideoLink } from "./VideoLink";

export function MusicVideos() {
  return (
    <section id="music" aria-labelledby="music-title" className="gutter py-24 md:py-36">
      <h2 id="music-title" data-reveal className="display mb-10 text-[clamp(1.5rem,3vw,3.4rem)] md:mb-14">
        <SplitText>Music videos & short films</SplitText>
      </h2>
      <ul className="grid gap-x-4 gap-y-10 md:grid-cols-6 md:gap-y-14">
        {musicAndShorts.map((video, i) => (
          <li key={video.id} data-reveal className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
            <VideoLink video={video} className="wipe block" style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <span className="shot block aspect-video rounded-lg">
                <span className="frame">
                  <Image src={thumbnailUrl(video)} alt="" fill sizes={i < 2 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"} className="object-cover" />
                </span>
              </span>
              <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="display block text-[clamp(1.2rem,2.1vw,2.4rem)]">{video.title}</span>
                <span className="label shrink-0">{video.embed === false ? "On YouTube" : "Watch"}</span>
              </span>
              <span className="mt-2 block text-base text-mute">{[video.category, video.year].filter(Boolean).join(", ")}</span>
              <span className="mt-1 block text-base leading-snug text-paper/85">{video.role}</span>
            </VideoLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

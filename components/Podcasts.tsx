import { podcasts } from "@/data/videos";
import { SplitText } from "./SplitText";
import { Still } from "./Still";
import { VideoLink } from "./VideoLink";

export function Podcasts() {
  return (
    <section aria-labelledby="podcasts-title" className="gutter py-24 md:py-36">
      <div data-reveal className="mb-12 md:mb-16">
        <h2 id="podcasts-title" className="display text-[8.4vw] md:text-[clamp(2.2rem,6vw,7rem)]">
          <SplitText>Podcasts</SplitText>
        </h2>
        <p className="rise mt-5 text-base text-mute md:text-lg">Conversations filmed for The Innovators and Disruptors Podcast.</p>
      </div>
      <ul className="grid grid-cols-2 gap-x-2 gap-y-9 md:grid-cols-4 md:gap-y-12">
        {podcasts.map((video, i) => (
          <li key={video.id} className={i < 2 ? "col-span-2" : ""}>
            <VideoLink video={video} className="group block">
              <span className="shot block aspect-video rounded-lg">
                <span className="frame brightness-75 transition-[transform,filter] group-hover:brightness-100">
                  <Still video={video} sizes={i < 2 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} />
                </span>
              </span>
              <span className={`mt-4 block font-medium leading-snug ${i < 2 ? "text-xl md:text-2xl" : "text-base md:text-lg"}`}>{video.title}</span>
              <span className="mt-1 block text-base text-mute">{video.category}</span>
            </VideoLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

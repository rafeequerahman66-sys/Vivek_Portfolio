import { champions } from "@/data/videos";
import { SplitText } from "./SplitText";
import { Still } from "./Still";
import { VideoLink } from "./VideoLink";

export function BreakfastWithChampions() {
  return (
    <section aria-labelledby="bwc-title" className="border-y border-line py-24 md:py-36">
      <div data-reveal className="gutter mb-12 grid gap-6 md:mb-16 md:grid-cols-[1fr_auto] md:items-end">
        <h2 id="bwc-title" className="display text-[11.4vw] leading-[0.92] md:text-[8.6vw]">
          <span className="block"><SplitText>Breakfast</SplitText></span>
          <span className="block md:pl-[1.35em]"><SplitText>with</SplitText></span>
          <span className="block"><SplitText>Champions</SplitText></span>
        </h2>
        <p className="rise max-w-[26ch] text-base text-mute md:pb-2 md:text-lg">
          Season nine of the Oaktree Sports talk show, hosted by Gaurav Kapur.
        </p>
      </div>
      <ul className="panels md:px-2">
        {champions.map((video) => (
          <li key={video.id}>
            <VideoLink video={video} className="block">
              <span className="shot block h-[118vw] rounded-lg md:h-[44vw] md:max-h-[88vh]">
                <span className="frame">
                  <Still video={video} sizes="(min-width: 768px) 60vw, 180vw" />
                  <span className="absolute inset-0 bg-linear-to-t from-ink/85 to-transparent to-50%" />
                </span>
                <span className="absolute inset-x-5 bottom-5 md:inset-x-6 md:bottom-6">
                  <span className="display block w-min text-[clamp(1.5rem,2.3vw,2.7rem)]">{video.title}</span>
                  <span className="mt-3 block text-base text-paper/85">{video.category.split(", ")[1]}</span>
                </span>
              </span>
            </VideoLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

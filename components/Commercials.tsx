import { brandClients, brandFilms, orangeHealth } from "@/data/videos";
import { SplitText } from "./SplitText";
import { Still } from "./Still";
import { VideoLink } from "./VideoLink";

export function Commercials() {
  return (
    <section id="brand" aria-labelledby="brand-title" className="py-24 md:py-36">
      <div data-reveal className="gutter mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
        <h2 id="brand-title" className="display max-w-[15ch] text-[8.4vw] md:text-[clamp(2.2rem,6vw,7rem)]">
          <SplitText>Commercials & brand work</SplitText>
        </h2>
        <p className="rise text-base text-mute md:text-right md:text-lg">
          Including {brandClients.join(" and ")}.
        </p>
      </div>

      <VideoLink video={orangeHealth} className="block px-2">
        <span className="shot block aspect-[4/3] rounded-lg md:aspect-[21/9]">
          <span className="frame">
            <Still video={orangeHealth} sizes="100vw" drift />
            <span className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent to-60%" />
          </span>
          <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-6 md:inset-x-8 md:bottom-8">
            <span>
              <span className="display block text-[clamp(1.4rem,3vw,3.4rem)]">{orangeHealth.title}</span>
              <span className="mt-2 block text-base text-paper/85">{orangeHealth.category}</span>
            </span>
            <span className="label shrink-0">Watch</span>
          </span>
        </span>
      </VideoLink>

      <ul className="mt-2 grid grid-cols-3 gap-2 px-2 md:grid-cols-[2.4fr_1fr_1fr_1fr]">
        {brandFilms.map((film) => (
          <li key={film.src} className={film.wide ? "max-md:col-span-3" : ""}>
            <figure>
              <div className={`shot rounded-lg ${film.wide ? "aspect-video md:aspect-auto md:h-[36vw]" : "aspect-[9/16] md:aspect-auto md:h-[36vw]"}`}>
                <video
                  data-inview
                  src={`${film.src}.mp4`}
                  poster={`${film.src}.jpg`}
                  preload="none"
                  muted
                  loop
                  playsInline
                  aria-label={`${film.title}, ${film.category.toLowerCase()}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-1 pt-3 text-base leading-snug">
                {film.title} <span className="block text-mute">{film.category}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

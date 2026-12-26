import { site } from "@/data/site";
import { ReelVideo } from "./ReelVideo";
import { SplitText } from "./SplitText";

export function Hero() {
  const [first, last] = site.name.split(" ");
  return (
    <section id="top" className="relative flex h-svh min-h-[34rem] flex-col justify-end overflow-hidden">
      <div className="loader" aria-hidden="true">
        <div className="loader-bar" />
        <div className="text-center">
          <p className="display text-[clamp(1.1rem,1.75vw,2rem)]">{site.name}</p>
          <p className="label mt-2 text-mute">{site.profession}</p>
        </div>
      </div>

      <ReelVideo />

      <div className="gutter relative pb-20 md:pb-24">
        <h1 className="display text-[20.5vw] leading-[0.86] md:whitespace-nowrap md:text-[11.35vw]">
          <SplitText by="letter" pieceClass="hero-char">{`${first} ${last}`}</SplitText>
        </h1>
        <div className="hero-late mt-5 flex flex-col gap-2 md:mt-7 md:flex-row md:items-baseline md:justify-between">
          <p className="label">{site.profession}</p>
          <p className="max-w-md text-base text-paper/80 md:text-lg">{site.tagline}</p>
        </div>
      </div>

      <a href="#work" className="label hero-late absolute bottom-5 left-[var(--gutter)] flex min-h-11 items-center gap-3 text-mute hover:text-paper">
        <span className="relative block h-7 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-3 animate-[scroll-hint_2s_var(--ease-film)_infinite] bg-paper" />
        </span>
        Scroll
      </a>
    </section>
  );
}

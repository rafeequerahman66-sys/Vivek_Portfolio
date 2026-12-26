import { highlights } from "@/data/site";
import { SplitText } from "./SplitText";

export function CareerHighlights() {
  return (
    <section aria-label="Career highlights" className="gutter py-32 md:py-52">
      <p data-reveal className="display mx-auto max-w-[24ch] text-balance text-center text-[clamp(1.6rem,3.9vw,4.4rem)] leading-[1.06]">
        <SplitText>Four Malayalam feature films, alongside music videos, short films, talk shows and brand shoots.</SplitText>
      </p>
      <dl data-reveal className="mt-32 grid gap-16 md:mt-48 md:grid-cols-[5fr_7fr] md:gap-8">
        {highlights.map((h, i) => (
          <div key={h.label} className="rise flex flex-col-reverse gap-3" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
            <dt className="label text-mute">{h.label}</dt>
            <dd className="display sheen w-fit pr-[0.06em] text-[clamp(6rem,19vw,20rem)] leading-[0.85]">{h.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

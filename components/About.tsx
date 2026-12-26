import Image from "next/image";
import { about, site } from "@/data/site";
import { SplitText } from "./SplitText";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      <div className="absolute inset-0">
        <div className="drift absolute inset-0">
          <Image
            src={about.portrait ?? "/photography/frames/dsc00309.jpg"}
            alt={about.portrait ? `Portrait of ${site.name}` : "Red sun setting behind palm silhouettes, photographed by Vivek Rajan"}
            fill
            sizes="100vw"
            className="scale-125 object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-ink via-transparent to-ink" />
      </div>
      <div data-reveal className="gutter relative grid gap-8 pb-16 pt-40 md:grid-cols-[1.25fr_1fr] md:items-end md:pb-24">
        <h2 id="about-title" className="display text-[11.6vw] leading-[0.92] md:text-[7.4vw]">
          <SplitText>Behind the frame.</SplitText>
        </h2>
        <p className="rise max-w-[46ch] text-lg leading-relaxed md:text-xl">{about.bio}</p>
      </div>
    </section>
  );
}

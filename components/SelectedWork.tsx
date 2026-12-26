import Image from "next/image";
import { selectedWork } from "@/data/videos";
import { WorkStage } from "./WorkStage";

const disciplines = [
  { label: "Films", href: "#films", src: "/photography/concerts/dsc06204.jpg" },
  { label: "Photography", href: "#photography", src: "/photography/frames/dsc00309.jpg" },
  { label: "Music & shorts", href: "#music", src: "/photography/concerts/dsc06399.jpg" },
  { label: "Brand work", href: "#brand", src: "/video/darren-clark.jpg" },
];

export function SelectedWork() {
  return (
    <>
      <nav aria-label="Disciplines" className="relative overflow-hidden px-[6vw] py-24 md:py-32">
        <ul className="skew-grid mx-auto grid max-w-[82rem] grid-cols-2 gap-2">
          {disciplines.map((d) => (
            <li key={d.href}>
              <a href={d.href} className="block">
                <span className="shot flex aspect-[4/3] items-center justify-center rounded-lg md:aspect-[16/9]">
                  <span className="frame">
                    <span className="upright absolute inset-0">
                      <Image src={d.src} alt="" fill sizes="50vw" className="object-cover" />
                    </span>
                    <span className="absolute inset-0 bg-ink/30" />
                  </span>
                  <span className="upright-text display relative whitespace-nowrap text-[3.5vw] md:text-[2.4vw]">{d.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <WorkStage projects={selectedWork} />
    </>
  );
}

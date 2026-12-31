import Image from "next/image";
import { filmography } from "@/data/filmography";
import { SplitText } from "./SplitText";
import { Still } from "./Still";
import { VideoLink } from "./VideoLink";

export function Filmography() {
  return (
    <section id="films" aria-labelledby="films-title" className="gutter py-24 md:py-36">
      <div data-reveal className="mb-12 md:mb-20">
        <h2 id="films-title" className="display text-[8.4vw] md:text-[clamp(2.2rem,6vw,7rem)]">
          <SplitText>Feature filmography</SplitText>
        </h2>
        <p className="rise mt-5 text-base text-mute md:text-lg">Associate and assistant cinematographer.</p>
      </div>

      <table className="block w-full text-left md:table">
        <thead className="label sr-only text-mute md:not-sr-only md:table-header-group">
          <tr>
            <th scope="col" className="pb-4 font-medium"><span className="sr-only">Poster</span></th>
            <th scope="col" className="pb-4 font-medium">Film</th>
            <th scope="col" className="pb-4 font-medium">Director</th>
            <th scope="col" className="pb-4 font-medium">Cast</th>
            <th scope="col" className="pb-4 font-medium">Director of photography</th>
            <th scope="col" className="pb-4 font-medium"><span className="sr-only">Trailer</span></th>
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {filmography.map((film) => (
            <tr
              key={film.title}
              className="group grid grid-cols-[6.5rem_1fr] gap-x-5 border-t border-line py-7 transition-colors duration-500 last:border-b hover:bg-white/[0.03] md:table-row md:py-0"
            >
              <td className="row-span-5 md:py-5 md:pr-6 md:align-middle lg:pr-10">
                <span className="shot block aspect-[2/3] w-full rounded md:w-24 lg:w-42">
                  <span className="frame">
                    <Image src={film.poster} alt={`${film.title} poster`} fill sizes="(min-width: 1024px) 168px, 104px" className="object-cover" />
                  </span>
                </span>
              </td>
              <th scope="row" className="font-normal md:py-8 md:pr-4 lg:pr-8 md:align-middle">
                <span className="display block text-[clamp(1.5rem,2.9vw,3.4rem)] transition-transform duration-700 ease-film md:group-hover:translate-x-4">
                  {film.title}
                </span>
                {(film.year || film.role) && (
                  <span className="mt-2 block text-base text-mute transition-transform duration-700 ease-film md:group-hover:translate-x-4">
                    {[film.year, film.role].filter(Boolean).join(", ")}
                  </span>
                )}
              </th>
              <Cell label="Director">{film.director}</Cell>
              <Cell label="Cast">{film.cast}</Cell>
              <Cell label="Director of photography">{film.dop}</Cell>
              <td className="max-md:mt-4 max-md:empty:hidden md:py-4 md:align-middle">
                {film.trailer && (
                  <VideoLink video={film.trailer} aria-label={`Watch the ${film.title} trailer`} className="block">
                    <span className="shot block aspect-video w-28 rounded md:w-20 lg:w-36 xl:w-52 md:opacity-55 md:transition-opacity md:duration-500 md:group-hover:opacity-100">
                      <span className="frame"><Still video={film.trailer} sizes="210px" /></span>
                    </span>
                  </VideoLink>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Cell({ label, children }: { label: string; children: string | null }) {
  return (
    <td className={`mt-3 text-base leading-snug text-paper/85 md:max-w-[17rem] md:py-8 md:pr-4 lg:pr-8 md:align-middle ${children ? "" : "max-md:hidden"}`}>
      <span className="mr-2 text-mute md:hidden">{label}:</span>
      {children}
    </td>
  );
}

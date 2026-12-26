import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="gutter overflow-hidden border-t border-line pb-6 pt-10">
      <div className="label flex flex-col justify-between gap-2 text-mute md:flex-row">
        <p>{site.name} © 2026</p>
        <p>{site.profession}</p>
      </div>
      <p aria-hidden="true" className="display sheen mt-24 whitespace-nowrap pb-[0.04em] text-[11.35vw] md:mt-40">{site.name}</p>
    </footer>
  );
}

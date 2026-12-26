import { services, site } from "@/data/site";
import { SplitText } from "./SplitText";

export function Services() {
  return (
    <section aria-labelledby="services-title" className="gutter py-24 md:py-36">
      <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
        <div data-reveal className="flex flex-col items-start justify-between gap-10">
          <h2 id="services-title" className="display text-[clamp(1.7rem,3vw,3.4rem)]"><SplitText>Services</SplitText></h2>
          <a href={`mailto:${site.email}?subject=Rates%20enquiry`} className="label rise hidden min-h-11 items-center border-b border-paper/50 hover:border-paper md:inline-flex">
            Enquire for rates
          </a>
        </div>
        <ul className="group">
          {services.map((service) => (
            <li
              key={service}
              className="display border-t border-line py-4 text-[clamp(1.15rem,2.5vw,2.9rem)] transition-opacity duration-500 last:border-b md:group-hover:opacity-30 md:hover:!opacity-100"
            >
              {service}
            </li>
          ))}
        </ul>
        <a href={`mailto:${site.email}?subject=Rates%20enquiry`} className="label inline-flex min-h-11 w-fit items-center border-b border-paper/50 md:hidden">
          Enquire for rates
        </a>
      </div>
    </section>
  );
}

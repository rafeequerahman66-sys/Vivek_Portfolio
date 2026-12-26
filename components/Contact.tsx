import { phoneHref, site, socials, whatsappHref } from "@/data/site";
import { SplitText } from "./SplitText";

const row = "group flex min-h-14 items-baseline justify-between gap-6 border-t border-line py-5 last:border-b";
const value = "text-right text-lg transition-transform duration-500 ease-film group-hover:-translate-x-3 md:text-2xl";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="gutter flex min-h-svh flex-col justify-center py-28 md:py-40">
      <div data-reveal>
        <h2 id="contact-title" className="display text-[12vw] leading-[0.92] md:text-[9.4vw]">
          <SplitText>Have a story to tell?</SplitText>
        </h2>
        <p className="rise mt-7 text-lg text-paper/85 md:text-2xl">Let’s create something worth remembering.</p>
      </div>
      <div className="mt-20 md:ml-auto md:mt-28 md:w-1/2">
        <a href={`mailto:${site.email}`} className={row}><span className="label text-mute">Email</span><span className={value}>{site.email}</span></a>
        <a href={phoneHref} className={row}><span className="label text-mute">Phone</span><span className={value}>{site.phone}</span></a>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={row}><span className="label text-mute">WhatsApp</span><span className={value}>Message Vivek</span></a>
        {socials.map((s) => s.url && (
          <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className={row}><span className="label text-mute">{s.label}</span><span className={value}>Follow</span></a>
        ))}
      </div>
    </section>
  );
}

export const site = {
  name: "Vivek Rajan",
  profession: "Cinematographer & Photographer",
  tagline: "Crafting stories through light, movement and perspective.",
  title: "Vivek Rajan | Cinematographer & Photographer",
  description:
    "Vivek Rajan is a cinematographer and photographer working across Malayalam feature films, music videos, short films, commercials and visual storytelling.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+91 8075295041",
  email: "vivek.g.raj@gmail.com",
};

export const phoneHref = `tel:${site.phone.replace(/\s/g, "")}`;
export const whatsappHref = `https://wa.me/${site.phone.replace(/\D/g, "")}`;

/** Paste the profile URL to publish a link. `null` keeps it off the site. */
export const socials: { label: string; url: string | null }[] = [
  { label: "Instagram", url: null },
  { label: "YouTube", url: null },
  { label: "IMDb", url: null },
];

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Films", href: "#films" },
  { label: "Photography", href: "#photography" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/** Hero showreel. Replace the files in /public/video to swap in a final cut. */
export const showreel = {
  desktop: "/video/showreel.mp4",
  mobile: "/video/showreel-mobile.mp4",
  poster: "/video/showreel.jpg",
};

export const about = {
  bio: "Vivek Rajan is a cinematographer and photographer. He has worked as an associate and assistant cinematographer on four Malayalam feature films, alongside music videos, short films, talk shows and brand shoots.",
  /** Path to a portrait of Vivek, e.g. "/about/portrait.jpg". */
  portrait: null as string | null,
};

export const highlights = [
  { value: "04", label: "Feature films" },
  { value: "2M+", label: "Views on Parvathy" },
];

export const services = [
  "Cinematography",
  "Film & Music Video Production",
  "Commercial Advertisements",
  "Photography",
  "Product Photography",
  "Fashion Photography",
  "Food & Beverage Photography",
  "Event & Concert Coverage",
  "Podcast & Interview Production",
];

/** Inam. Fill in festival, year and award once confirmed; null fields are not shown. */
export const recognition: { festival: string; award: string; year: string | null }[] = [
  { festival: "Miami film festival", award: "Festival recognition", year: null },
  { festival: "Regional festivals", award: "Special mentions", year: null },
];

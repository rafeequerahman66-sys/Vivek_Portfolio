import { nav, site } from "@/data/site";
import { MenuLinks } from "./MenuLinks";

export function Navigation() {
  return (
    <>
      <div className="top-blur" />
      <header className="gutter fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between">
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="label group block py-3">
                  <span className="block overflow-clip">
                  <span className="relative block transition-transform duration-500 ease-film after:absolute after:left-0 after:top-full after:content-[attr(data-label)] group-hover:-translate-y-full" data-label={item.label}>
                    {item.label}
                  </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" popoverTarget="menu" className="label -ml-2 min-h-11 px-2 md:hidden">
          Menu
        </button>
        <a href="#top" className="nav-brand display py-3 text-base md:text-lg">
          {site.name}
        </a>
      </header>
      <MenuLinks />
    </>
  );
}

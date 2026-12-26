"use client";

import { nav } from "@/data/site";

/** Mobile menu, on the native popover: Esc, focus and top layer come from the browser. */
export function MenuLinks() {
  return (
    <nav
      id="menu"
      popover="auto"
      aria-label="Menu"
      className="gutter h-dvh w-full max-w-none bg-ink py-4 text-paper md:hidden"
      onClick={(e) => {
        if ((e.target as Element).closest("a")) e.currentTarget.hidePopover();
      }}
    >
      <button type="button" popoverTarget="menu" popoverTargetAction="hide" className="label -ml-2 min-h-11 px-2">
        Close
      </button>
      <ul className="mt-[14vh]">
        {nav.map((item) => (
          <li key={item.href} className="border-t border-line last:border-b">
            <a href={item.href} className="display block py-5 text-[min(8.4vw,2.6rem)]">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

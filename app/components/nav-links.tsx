"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    name: "Inicio",
    path: "/",
    block: "bg-block-g",
    ariaLabel: "Ir a la página principal del nido infantil"
  },
  {
    name: "Servicios",
    path: "/servicios",
    block: "bg-block-r",
    ariaLabel: "Ver servicios de guardería y estimulación temprana"
  },
  {
    name: "Contacto",
    path: "/contacto",
    block: "bg-block-u",
    ariaLabel: "Contactar con el nido infantil"
  },
];

// Position and tilt of the block behind each link. The tilts are the ones the
// letters G, R and U have in the logo.
const BLOCK_POSITIONS = [
  "translate-x-0 rotate-0",
  "translate-x-full -rotate-2",
  "translate-x-[200%] rotate-2",
];

// The only client-side part of the navigation: one block slides behind the
// link of the current page and takes the color of its letter in the logo.
export default function NavLinks() {
  const pathname = usePathname();
  const activeIndex = navItems.findIndex((item) => item.path === pathname);

  return (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1/3 transition-[translate,rotate,opacity] duration-600 ease-soft ${
          activeIndex === -1 ? "opacity-0" : BLOCK_POSITIONS[activeIndex]
        }`}
      >
        {navItems.map((item, index) => (
          <span
            key={item.path}
            className={`absolute inset-0 rounded-lg transition-opacity duration-600 ease-soft md:rounded-xl ${item.block} ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </span>

      {navItems.map((item, index) => (
        <Link
          key={item.path}
          href={item.path}
          aria-label={item.ariaLabel}
          aria-current={index === activeIndex ? "page" : undefined}
          className="group/link relative flex h-10 w-[clamp(4.25rem,21vw,7.25rem)] items-center justify-center rounded-lg text-sm font-semibold text-ink md:h-12 md:rounded-xl md:text-base"
        >
          {index !== activeIndex && (
            <span
              aria-hidden="true"
              className={`absolute inset-x-1/4 bottom-1.5 h-0.5 origin-left scale-x-0 rounded-full transition-[scale] duration-450 ease-soft group-hover/link:scale-x-100 md:bottom-2 ${item.block}`}
            />
          )}
          <span className="relative">{item.name}</span>
        </Link>
      ))}
    </>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    name: "Inicio",
    path: "/",
    color: "bg-cyan-400",
    activeColor: "bg-cyan-500",
    hoverColor: "hover:bg-cyan-500",
    ariaLabel: "Ir a la página principal del nido infantil"
  },
  {
    name: "Servicios",
    path: "/servicios",
    color: "bg-amber-400",
    activeColor: "bg-amber-400",
    hoverColor: "hover:bg-amber-500",
    ariaLabel: "Ver servicios de guardería y estimulación temprana"
  },
  {
    name: "Contacto",
    path: "/contacto",
    color: "bg-orange-400",
    activeColor: "bg-orange-400",
    hoverColor: "hover:bg-orange-500",
    ariaLabel: "Contactar con el nido infantil"
  },
];

// Shared by every link. The current page's link only changes its background
// color and is drawn slightly larger; it keeps shadow-sm (shadow-lg is for hover).
const LINK_CLASSES =
  "text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 font-semibold min-w-[110px] sm:min-w-[130px] text-center relative tracking-wide";

// The only client-side part of the header: it highlights the current route.
export default function NavLinks() {
  const pathname = usePathname();

  return (
    <>
      {navItems.map((item) => {
        const isActive = pathname === item.path;
        return (
          <Link
            key={item.path}
            href={item.path}
            aria-label={item.ariaLabel}
            aria-current={isActive ? "page" : undefined}
            className={`${LINK_CLASSES} ${item.hoverColor} ${
              isActive ? `${item.activeColor} scale-[1.03]` : `${item.color} scale-100`
            }`}
          >
            <span className="relative">{item.name}</span>
          </Link>
        );
      })}
    </>
  );
}

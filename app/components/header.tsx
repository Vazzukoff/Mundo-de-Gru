import Link from "next/link";
import Image from "next/image";
import HeaderFrame from "./header-frame";
import NavLinks from "./nav-links";

/**
 * Floating bar with the logo hanging from it on a tab. Once the page scrolls,
 * HeaderFrame sets data-scrolled: the bar docks to the top edge, the tab folds
 * behind it and the logo shrinks to fit. Only transforms and opacity change,
 * so the page never moves.
 */
export default function Header() {
  return (
    <HeaderFrame className="group/header pointer-events-none sticky top-0 z-50 h-(--header-height) px-3 pt-(--header-gap) sm:px-4">
      <div className="pointer-events-auto relative mx-auto h-(--header-bar) max-w-6xl drop-shadow-[0_8px_18px_rgb(43_26_82/0.12)] transition-[translate] duration-500 ease-soft group-data-scrolled/header:-translate-y-(--header-gap)">
        {/* Tab: it starts halfway down the bar, so the bar keeps its own corners
            when the tab folds; ::after rounds the inner corner where they meet. */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-0 h-18 w-24 origin-top rounded-b-3xl bg-white transition-[scale] duration-500 ease-soft after:absolute after:top-[calc(var(--header-bar)/2)] after:left-full after:size-4 after:bg-[radial-gradient(circle_at_100%_100%,transparent_15.5px,white_16px)] group-data-scrolled/header:scale-y-[0.1] md:h-22 md:w-32"
        />
        <div aria-hidden="true" className="absolute inset-0 rounded-[1.25rem] bg-white" />
        {/* Squares the top corners while the bar is docked */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/2 bg-white opacity-0 transition-opacity duration-300 ease-soft group-data-scrolled/header:opacity-100"
        />

        <div className="relative flex h-full items-center justify-between pr-2 md:pr-3">
          <Link
            href="/"
            aria-label="El Mundo de Gru - Nido Infantil - Ir al inicio"
            className="absolute top-2 left-2.5 origin-top-left rounded-lg transition-[scale] duration-500 ease-soft group-data-scrolled/header:scale-[0.53] md:left-3.5"
          >
            <Image
              className="h-[clamp(4rem,21vw,4.75rem)] w-auto md:h-25"
              src="/assets/logo-header.jpg"
              alt="Logo El Mundo de Gru - Nido Infantil y Guardería especializada en estimulación temprana"
              width={103}
              height={100}
              loading="eager"
            />
          </Link>

          <nav aria-label="Navegación principal" className="relative ml-auto grid grid-cols-3">
            <NavLinks />
          </nav>
        </div>
      </div>
    </HeaderFrame>
  );
}

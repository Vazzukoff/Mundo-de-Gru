import Link from "next/link";
import Image from "next/image";
import NavLinks from "./nav-links";

export default function Header() {
  return (
    <header 
      className="bg-white backdrop-blur-md shadow-md border-b border-gray-200 px-4 sm:px-6 pt-4 pb-0 sticky top-0 z-50"
      role="banner"
    >
      <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4">
        {/* Logo */}
        <Link 
          href="/" 
          className="flex justify-center sm:justify-start group"
          aria-label="El Mundo de Gru - Nido Infantil - Ir al inicio"
        >
          <div className="relative">
            <Image
              className="h-20 sm:h-24 w-auto object-contain mx-auto sm:mx-0 transition-all duration-300"
              src="/assets/logo.jpg"
              alt="Logo El Mundo de Gru - Nido Infantil y Guardería especializada en estimulación temprana"
              width={96}
              height={96}
              loading="eager"
            />
          </div>
        </Link>

        {/* Navegación */}
        <nav 
          className="mt-4 sm:mt-0 flex flex-wrap justify-center sm:justify-end gap-2 text-sm sm:text-base font-medium"
          aria-label="Navegación principal"
        >
          <NavLinks />
        </nav>
      </div>

      {/* Línea inferior decorativa */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-300 via-amber-300 to-orange-300 opacity-70"
        role="presentation"
        aria-hidden="true"
      ></div>
    </header>
  );
}
import Link from "next/link";
import PosterPreload from "./poster-preload";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[1.75rem] md:rounded-b-[2.5rem]"
      aria-labelledby="hero-heading"
    >
      <PosterPreload href="/portada.jpg" />

      {/* Video de fondo */}
      <video
        className="block h-[84svh] min-h-[34rem] w-full object-cover md:h-[94svh]"
        autoPlay
        loop
        muted
        playsInline
        poster="/portada.jpg"
      >
        {/* With "reduce motion" no source matches: only the poster is shown (and nothing is downloaded). */}
        <source src="/video-portada.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
        <source src="/video-portada.webm" type="video/webm" media="(prefers-reduced-motion: no-preference)" />
      </video>

      {/* Contenido principal. El velo de tinta es su propio fondo: mide lo mismo que
          el texto en cualquier pantalla, así que siempre se lee y la imagen queda limpia. */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center bg-linear-to-t from-[#1b1037]/90 via-[#1b1037]/65 via-62% to-transparent px-4 pt-40 pb-14 text-center text-white md:pb-20">
        {/* Badge decorativo */}
        <p className="animate-rise -rotate-2 rounded-lg bg-block-g px-3.5 py-1.5 text-sm font-semibold text-ink md:text-base">
          ¡Bienvenidos!
        </p>

        {/* Título principal */}
        <h1
          id="hero-heading"
          className="mt-5 animate-rise text-4xl leading-[1.05] font-bold tracking-[-0.025em] text-balance [animation-delay:90ms] md:mt-6 md:text-7xl"
        >
          ¡Admisión 2026 abierta!
        </h1>

        {/* Descripción */}
        <p className="mt-4 max-w-xs animate-rise text-base leading-relaxed text-balance [animation-delay:180ms] md:mt-5 md:max-w-xl md:text-xl">
          Matrículas abiertas para el próximo año, agenda una visita y conócenos
        </p>

        <div className="mt-7 animate-rise [animation-delay:270ms] md:mt-9">
          <Link
            href="/contacto"
            className="group button-main h-14 px-8 text-base focus-visible:outline-white md:h-16 md:px-10 md:text-lg"
          >
            <span className="relative">Agenda una visita</span>
            <svg
              className="relative size-4 transition-[translate] duration-300 ease-soft group-hover:translate-x-1 md:size-5"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

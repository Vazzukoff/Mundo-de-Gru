import Image from "next/image"
import SectionHeader from '@/components/section-header';
import Reveal from '@/utils/reveal';

// Rendered width incl. the 1.04 hover zoom. The photos have the 3:2 shape of
// their box, except the wider patio one, which is cropped at the sides.
const IMAGE_SIZES =
  "(min-width: 1184px) 583px, (min-width: 768px) calc(52vw - 33px), calc(104vw - 33px)";
const WIDE_IMAGE_SIZES =
  "(min-width: 1184px) 691px, (min-width: 768px) calc(62vw - 39px), calc(123vw - 39px)";

const SPACES = [
  {
    label: "Aulas Educativas",
    color: "bg-block-g",
    title: "Aulas Educativas para Estimulación Temprana",
    text: "Nuestras aulas de nido infantil son amplias, luminosas y organizadas por contextos de aprendizaje. Cada espacio está cuidadosamente preparado para la estimulación temprana, invitando a la exploración, el juego y el descubrimiento.",
    image: "/images/instalaciones/aula.JPG",
    alt: "Aulas educativas del nido infantil equipadas para estimulación temprana con áreas de aprendizaje",
    sizes: IMAGE_SIZES,
  },
  {
    label: "Patio",
    color: "bg-block-u",
    title: "Patio de Juegos y Movimiento Libre",
    text: "Amplio espacio seguro de guardería diseñado para que los niños exploren el movimiento libre mientras desarrollan sus habilidades motrices y sociales a través de actividades de estimulación temprana al aire libre.",
    image: "/images/instalaciones/patio.jpg",
    alt: "Patio seguro del nido infantil para juego libre y desarrollo motor",
    sizes: WIDE_IMAGE_SIZES,
  },
  {
    label: "Comedor",
    color: "bg-block-u",
    title: "Comedor Nutritivo y Acogedor",
    text: "Nuestro comedor de guardería es un espacio acogedor y cuidadosamente diseñado donde los niños disfrutan alimentos nutritivos a la vez que experimentan autonomía y convivencia.",
    image: "/images/instalaciones/comedor.JPG",
    alt: "Comedor del nido infantil con alimentación nutritiva y ambiente acogedor",
    sizes: IMAGE_SIZES,
  },
  {
    label: "Gimnasio",
    color: "bg-block-r",
    title: "Gimnasio de Estimulación Motriz",
    text: "Espacio seguro y amplio de estimulación temprana equipado con colchonetas, rampas, túneles, bloques y materiales suaves que invitan a trepar, saltar y explorar sus capacidades motoras.",
    image: "/images/instalaciones/gimnasio.JPG",
    alt: "Gimnasio del nido con equipamiento para desarrollo motor y estimulación temprana",
    sizes: IMAGE_SIZES,
  },
];

export default function Instalaciones() {
  return (
    <section
      className="bg-white px-4 py-20 md:py-28"
      aria-labelledby="instalaciones-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="instalaciones-heading" title="Nuestras Instalaciones">
          Espacios de guardería diseñados especialmente para la estimulación temprana y el desarrollo integral de tu pequeño
        </SectionHeader>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
          {SPACES.map((space, index) => (
            <Reveal key={space.label} as="article" delay={(index % 2) * 120} className="group">
              <div className="relative aspect-3/2 overflow-hidden rounded-3xl bg-mist">
                <Image
                  src={space.image}
                  alt={space.alt}
                  className="size-full object-cover transition-[scale] duration-1000 ease-soft group-hover:scale-104"
                  width={800}
                  height={600}
                  sizes={space.sizes}
                  loading="lazy"
                />
                <p className={`absolute top-4 left-4 rounded-lg px-3 py-1.5 text-sm font-semibold text-ink ${space.color}`}>
                  {space.label}
                </p>
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-[-0.01em] text-balance text-ink">
                {space.title}
              </h3>
              <p className="mt-2 leading-relaxed text-pretty text-ink-soft">{space.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

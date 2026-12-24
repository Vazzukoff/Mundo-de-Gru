import { FaUsers, FaHeart, FaAppleAlt, FaHome } from "react-icons/fa";
import Image from "next/image";
import IconBlock from '@/components/icon-block';
import SectionHeader from '@/components/section-header';
import Reveal from '@/utils/reveal';

// Every photo is at most as wide as its 2:1 box, so the width decides
// (incl. the 1.04 hover zoom).
const IMAGE_SIZES =
  "(min-width: 1184px) 583px, (min-width: 1024px) calc(52vw - 33px), calc(104vw - 33px)";

const WORKSHOPS = [
  {
    color: "u",
    accent: "text-block-u",
    icon: <FaUsers />,
    title: "Talleres para padres y abuelos",
    text: "Ofrecemos talleres de estimulación temprana diseñados para acompañar a los padres en el desarrollo de habilidades de crianza, técnicas de comunicación y estrategias de apoyo emocional.",
    image: "/images/servicios/talleres/padres.jpg",
    alt: "Talleres para padres y abuelos del nido infantil sobre crianza y estimulación temprana",
    highlight: "Fortalecemos vínculos familiares",
  },
  {
    color: "g",
    accent: "text-block-g",
    icon: <FaUsers />,
    title: "Talleres para nanas",
    text: "Ofrecemos formación especializada en estimulación temprana para nanas y cuidadores, enfocada en primeros auxilios, estímulo temprano y manejo de conductas en nuestra guardería.",
    image: "/images/servicios/talleres/nanas.jpg",
    alt: "Talleres de capacitación para nanas en estimulación temprana y primeros auxilios",
    highlight: "Capacitación profesional certificada",
  },
  {
    color: "r",
    accent: "text-block-r",
    icon: <FaAppleAlt />,
    title: "Taller de Nutrición Infantil",
    text: "Aprende sobre alimentación saludable infantil en nuestro nido, preparación de loncheras nutritivas, manejo de alergias alimentarias y creación de hábitos alimentarios positivos.",
    image: "/images/servicios/talleres/nutricion.jpg",
    alt: "Taller de nutrición infantil sobre alimentación saludable y loncheras nutritivas",
    highlight: "Alimentación consciente y saludable",
  },
  {
    color: "u",
    accent: "text-block-u",
    icon: <FaHome />,
    title: "Taller Proyecto de Familia",
    text: "Construye un plan familiar sólido enfocado en valores, tradiciones, comunicación efectiva y creación de un ambiente hogareño que favorezca el desarrollo integral de los niños.",
    image: "/images/servicios/talleres/taller de familia.jpg",
    alt: "Taller proyecto de familia para fortalecer vínculos y comunicación familiar",
    highlight: "Unidos construimos hogares felices",
  },
] as const;

export default function Talleres() {
  return (
    <section className="mt-24 md:mt-32" aria-labelledby="talleres-heading">
      <SectionHeader id="talleres-heading" title="Talleres complementarios">
        Talleres especializados para toda la familia educativa
      </SectionHeader>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {WORKSHOPS.map((workshop, index) => (
          <Reveal
            key={workshop.title}
            as="article"
            delay={(index % 2) * 120}
            className="group flex flex-col overflow-hidden rounded-3xl bg-white"
          >
            <div className="aspect-2/1 overflow-hidden bg-ink/5">
              <Image
                src={workshop.image}
                alt={workshop.alt}
                className="size-full object-cover transition-[scale] duration-1000 ease-soft group-hover:scale-104"
                width={800}
                height={600}
                sizes={IMAGE_SIZES}
                loading="lazy"
              />
            </div>
            <div className="flex grow flex-col p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <IconBlock color={workshop.color}>{workshop.icon}</IconBlock>
                <h3 className="text-xl leading-snug font-bold tracking-[-0.01em] text-balance text-ink sm:text-2xl">
                  {workshop.title}
                </h3>
              </div>
              <p className="mt-5 mb-7 leading-relaxed text-pretty text-ink-soft">{workshop.text}</p>
              <div className="mt-auto flex items-center gap-3 border-t border-ink/10 pt-5">
                <FaHeart className={workshop.accent} aria-hidden="true" />
                <span className="text-sm font-semibold text-ink">{workshop.highlight}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

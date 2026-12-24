import { MdFamilyRestroom } from "react-icons/md";
import { LuBrain } from "react-icons/lu";
import { FaHome } from "react-icons/fa";
import IconBlock from '@/components/icon-block';
import SectionHeader from '@/components/section-header';
import Reveal from '@/utils/reveal';

const REASONS = [
  {
    color: "g",
    icon: <MdFamilyRestroom className="text-2xl" />,
    title: "Guardería con enfoque familiar",
    text: "En El mundo de Gru, nuestro nido aspira a forjar una estrecha relación no solo con los pequeños sino también con las familias para contribuir con la formación integral, creando una comunidad comprometida con el desarrollo de cada niño.",
  },
  {
    color: "r",
    icon: <LuBrain className="text-2xl" />,
    title: "Estimulación temprana por proyectos",
    text: "En nuestro nido, aplicamos una metodología de estimulación temprana basada en proyectos que potencia la curiosidad natural de los niños. A través del juego, la exploración y la reflexión, desarrollan pensamiento crítico, creatividad y autonomía.",
  },
  {
    color: "u",
    icon: <FaHome className="text-2xl" />,
    title: "Equipado para estimulación",
    text: "Creemos que el ambiente es un educador más. Por eso, diseñamos espacios seguros, acogedores y estimulantes donde cada rincón invita a descubrir, crear y compartir en un entorno óptimo para el aprendizaje.",
  },
] as const;

export default function Unicos() {
  return (
    <section
      className="bg-mist px-4 py-20 md:py-28"
      aria-labelledby="unicos-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="unicos-heading" title="¿Qué nos diferencia?" />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {REASONS.map((reason, index) => (
            <Reveal
              key={reason.title}
              as="article"
              delay={index * 120}
              className="rounded-3xl bg-white p-7 lg:p-9"
            >
              <IconBlock color={reason.color}>{reason.icon}</IconBlock>
              <h3 className="mt-7 text-xl leading-snug font-bold tracking-[-0.01em] text-balance text-ink lg:text-2xl">
                {reason.title}
              </h3>
              <p className="mt-3 leading-relaxed text-pretty text-ink-soft">{reason.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

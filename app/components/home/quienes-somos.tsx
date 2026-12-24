import SectionHeader from '@/components/section-header';
import Reveal from '@/utils/reveal';

export default function QuienesSomos() {
  return (
    <section
      className="bg-mist px-4 py-20 md:py-28"
      aria-labelledby="quienes-somos-heading"
    >
      <SectionHeader id="quienes-somos-heading" title="¿Quiénes somos?" />

      <Reveal
        as="article"
        className="mx-auto max-w-3xl space-y-6 text-center text-lg leading-relaxed text-pretty text-ink-soft md:space-y-7"
      >
        <p className="text-xl leading-relaxed text-balance text-ink md:text-2xl md:leading-normal">
          <strong className="font-bold">El mundo de Gru</strong> es un{' '}
          nido y centro de educación inicial conformado por profesionales apasionados y especializados en el{' '}
          desarrollo integral de niños y niñas de hasta 5 años.
        </p>

        <p>
          Como centro especializado en estimulación temprana, nuestro propósito es brindar un{' '}
          <strong className="font-semibold text-ink">espacio seguro, alegre y lleno de aprendizaje</strong>,
          donde los valores y el juego se convierten en las principales herramientas para formar grandes personas.
        </p>

        <p>
          Creemos en la importancia de{' '}
          <strong className="font-semibold text-ink">construir una relación cercana no solo con los pequeños, sino también con sus familias</strong>, integrándolas activamente
          en el proceso educativo de estimulación temprana para crear una verdadera comunidad comprometida con el bienestar y crecimiento de cada niño.
        </p>
      </Reveal>
    </section>
  );
}

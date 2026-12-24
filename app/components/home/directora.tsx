import Image from "next/image"
import SectionHeader from '@/components/section-header';
import Reveal from '@/utils/reveal';

export default function Directora() {
  return (
    <section
      className="bg-mist px-4 pt-4 pb-20 md:pb-28"
      aria-labelledby="directora-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="directora-heading" title="Nuestra Directora" />

        <article className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="settle" className="relative">
            <Image
              src="/images/directora.JPG"
              alt="Miss Gru - Directora fundadora del nido infantil El Mundo de Gru especializado en estimulación temprana"
              className="aspect-4/3 w-full rounded-3xl object-cover lg:aspect-square"
              width={800}
              height={600}
              sizes="(min-width: 1184px) 816px, (min-width: 1024px) calc(75vw - 72px), calc(113vw - 36px)"
            />
            <p className="absolute -bottom-4 left-6 -rotate-2 rounded-lg bg-block-r px-4 py-2 font-semibold text-ink">
              Directora Fundadora
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="text-3xl font-bold tracking-[-0.02em] text-ink lg:text-4xl">
              Miss Gru
            </h3>

            <div className="mt-5 space-y-5 text-lg leading-relaxed text-pretty text-ink-soft">
              <p>
                Hola, soy Grushenka Bezzubikoff y tengo el privilegio de dirigir El Mundo de Gru. He dedicado más de{' '}
                <strong className="font-semibold text-ink">30 años a acompañar niños, niñas y familias desde el amor, respeto y escucha atenta</strong> en nuestro nido.
              </p>
              <p>
                Mi compromiso en nuestro nido es ofrecer un espacio seguro y cálido en donde <strong className="font-semibold text-ink">cada pequeño pueda crecer a su
                propio ritmo</strong> a través de estimulación temprana personalizada.
              </p>
              <p>
                Mi objetivo no es solo forjar un lazo con los niños sino también con sus familias para así{' '}
                <strong className="font-semibold text-ink">trabajar juntos en su desarrollo integral</strong>. Los invito a conocernos y ser parte de nuestra gran familia.
              </p>
            </div>
          </Reveal>
        </article>
      </div>
    </section>
  )
}

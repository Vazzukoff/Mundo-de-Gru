import { MdOutlineToys } from "react-icons/md";
import { FaUtensils } from "react-icons/fa";
import { FaHeart, FaAppleAlt } from "react-icons/fa";
import Image from "next/image";
import IconBlock from '@/components/icon-block';
import Reveal from '@/utils/reveal';

const IMAGE_SIZES =
  "(min-width: 1184px) 544px, (min-width: 1024px) calc(50vw - 48px), calc(100vw - 32px)";

export default function ServiciosExtra() {
  return (
    <div className="space-y-16 md:space-y-24">
      <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="flex items-center gap-4">
            <IconBlock color="g">
              <MdOutlineToys className="text-2xl" />
            </IconBlock>
            <h2 className="text-3xl font-bold tracking-[-0.02em] text-ink md:text-4xl">
              Guardería
            </h2>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-ink-soft">
            Acogemos a los niños en nuestra guardería con amor y respeto, fomentando su autonomía y confianza en sí mismos. Entre juegos, 
            risas y momentos de exploración, construimos a lo largo del día lazos de amistad que fortalecen su desarrollo 
            emocional y social en nuestro nido.
          </p>
          <div className="mt-7 flex items-center gap-3 border-t border-ink/10 pt-5">
            <FaHeart className="text-lg text-block-g" aria-hidden="true" />
            <span className="font-semibold text-ink">Atención personalizada</span>
          </div>
        </div>

        <Image
          src="/images/servicios/guarderia/guarderia.JPG"
          alt="Servicio de guardería del nido infantil con niños jugando y explorando en ambiente seguro"
          className="aspect-3/2 w-full rounded-3xl object-cover"
          width={800}
          height={600}
          sizes={IMAGE_SIZES}
          loading="eager"
          fetchPriority="high"
        />
      </article>

      <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <Reveal variant="settle" className="order-2 lg:order-1">
          <Image
            src="/images/servicios/comedor/comedor.JPG"
            alt="Comedor nutritivo del nido infantil con alimentación balanceada supervisada por nutricionista"
            className="aspect-3/2 w-full rounded-3xl object-cover"
            width={800}
            height={600}
            sizes={IMAGE_SIZES}
            loading="lazy"
          />
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2">
          <div className="flex items-center gap-4">
            <IconBlock color="r">
              <FaUtensils />
            </IconBlock>
            <h2 className="text-3xl font-bold tracking-[-0.02em] text-ink md:text-4xl">
              Comedor
            </h2>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-ink-soft">
            Ofrecemos comida diaria en nuestro nido con proteínas, carbohidratos y grasas saludables para el crecimiento de tu hijo, complementando 
            su desarrollo cognitivo. Los menús son recomendados por una nutricionista especializada en niños.
          </p>
          <div className="mt-7 flex items-center gap-3 border-t border-ink/10 pt-5">
            <FaAppleAlt className="text-lg text-block-r" aria-hidden="true" />
            <span className="font-semibold text-ink">Menús balanceados y nutritivos</span>
          </div>
        </Reveal>
      </article>
    </div>
  )
}

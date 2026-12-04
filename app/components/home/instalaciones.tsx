import Image from "next/image"
import Reveal from '@/utils/reveal';

// Rendered width incl. the group-hover:scale-110 zoom; on phones the h-64 box
// is height-bound (object-cover), so the image needs >= 256px * aspect ratio.
const IMAGE_SIZES =
  "(min-width: 1184px) 614px, (min-width: 980px) 55vw, (min-width: 768px) 502px, (min-width: 490px) calc(110vw - 37px), 502px";

export default function Instalaciones() {
  return (
    <section 
      className="bg-white py-16 px-4"
      aria-labelledby="instalaciones-heading"
    >
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <Reveal
            as="h2"
            id="instalaciones-heading"
            variant="fromAbove"
            delay={100}
            className="font-bold text-4xl sm:text-5xl text-gray-800 mb-6"
          >
            Nuestras Instalaciones
          </Reveal>
          <Reveal
            variant="divider"
            delay={200}
            className="w-24 h-1 bg-gradient-to-r from-cyan-500 via-amber-400 to-orange-400 mx-auto rounded-full mb-8"
            role="presentation"
          />
          <Reveal
            as="p"
            variant="fromBelow"
            delay={300}
            className="text-lg text-gray-600 font-medium max-w-2xl mx-auto"
          >
            Espacios de guardería diseñados especialmente para la estimulación temprana y el desarrollo integral de tu pequeño
          </Reveal>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Aulas Educativas */}
          <Reveal as="article" variant="fromFarBelow" delay={400} className="group">
            <div className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent z-10"></div>
                <Image
                  src="/images/instalaciones/aula.JPG"
                  alt="Aulas educativas del nido infantil equipadas para estimulación temprana con áreas de aprendizaje"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  width={800}
                  height={600}
                  sizes={IMAGE_SIZES}
                />
                <div className="absolute top-4 left-4 bg-cyan-500 text-white px-4 py-2 rounded-lg shadow-lg z-20">
                  <p className="font-bold text-sm">Aulas Educativas</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 border-b-2 border-cyan-500 pb-2 inline-block">
                  Aulas Educativas para Estimulación Temprana
                </h3>
                <p className="text-gray-600 font-medium leading-relaxed">
                  Nuestras aulas de nido infantil son amplias, luminosas y organizadas por contextos de aprendizaje. Cada espacio 
                  está cuidadosamente preparado para la estimulación temprana, invitando a la exploración, el juego y el descubrimiento.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Patio */}
          <Reveal as="article" variant="fromFarBelow" delay={550} className="group">
            <div className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent z-10"></div>
                <Image
                  src="/images/instalaciones/patio.jpg"
                  alt="Patio seguro del nido infantil para juego libre y desarrollo motor"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  width={800}
                  height={600}
                  sizes={IMAGE_SIZES}
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-orange-400 text-white px-4 py-2 rounded-lg shadow-lg z-20">
                  <p className="font-bold text-sm">Patio</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 border-b-2 border-orange-400 pb-2 inline-block">
                  Patio de Juegos y Movimiento Libre
                </h3>
                <p className="text-gray-600 font-medium leading-relaxed">
                  Amplio espacio seguro de guardería diseñado para que los niños exploren el movimiento libre mientras desarrollan sus habilidades motrices 
                  y sociales a través de actividades de estimulación temprana al aire libre.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Comedor */}
          <Reveal as="article" variant="fromFarBelow" delay={700} className="group">
            <div className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-transparent z-10"></div>
                <Image
                  src="/images/instalaciones/comedor.JPG"
                  alt="Comedor del nido infantil con alimentación nutritiva y ambiente acogedor"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  width={800}
                  height={600}
                  sizes={IMAGE_SIZES}
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-orange-400 text-white px-4 py-2 rounded-lg shadow-lg z-20">
                  <p className="font-bold text-sm">Comedor</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 border-b-2 border-orange-400 pb-2 inline-block">
                  Comedor Nutritivo y Acogedor
                </h3>
                <p className="text-gray-600 font-medium leading-relaxed">
                  Nuestro comedor de guardería es un espacio acogedor y cuidadosamente diseñado donde los niños disfrutan alimentos 
                  nutritivos a la vez que experimentan autonomía y convivencia.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Gimnasio */}
          <Reveal as="article" variant="fromFarBelow" delay={850} className="group">
            <div className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent z-10"></div>
                <Image
                  src="/images/instalaciones/gimnasio.JPG"
                  alt="Gimnasio del nido con equipamiento para desarrollo motor y estimulación temprana"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  width={800}
                  height={600}
                  sizes={IMAGE_SIZES}
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-amber-400 text-white px-4 py-2 rounded-lg shadow-lg z-20">
                  <p className="font-bold text-sm">Gimnasio</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 border-b-2 border-amber-400 pb-2 inline-block">
                  Gimnasio de Estimulación Motriz
                </h3>
                <p className="text-gray-600 font-medium leading-relaxed">
                  Espacio seguro y amplio de estimulación temprana equipado con colchonetas, rampas, túneles, bloques y materiales suaves que invitan a 
                  trepar, saltar y explorar sus capacidades motoras.
                </p>
              </div>
            </div>
          </Reveal> 
        </div>
      </div>
    </section>
  )
}
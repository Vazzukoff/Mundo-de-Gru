import { MdFamilyRestroom } from "react-icons/md";
import { LuBrain } from "react-icons/lu";
import { FaHome } from "react-icons/fa";
import Reveal from '@/utils/reveal';

export default function Unicos() {
  return (
    <section 
      className="bg-gray-50 py-16 px-4"
      aria-labelledby="unicos-heading"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <header className="text-center mb-12">
          <Reveal
            as="h2"
            id="unicos-heading"
            variant="fromAbove"
            delay={100}
            className="font-bold text-4xl sm:text-5xl text-gray-800 mb-6"
          >
            ¿Qué nos diferencia?
          </Reveal>

          <Reveal
            variant="divider"
            delay={300}
            className="w-24 h-1 bg-gradient-to-r from-cyan-500 via-amber-400 to-orange-400 mx-auto rounded-full"
            role="presentation"
          />
        </header>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* ARTICLE 1 */}
          <Reveal as="article" variant="fromFarBelow" delay={500} className="group">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center h-full border-2 border-cyan-500 hover:-translate-y-2">
              <div 
                className="w-20 h-20 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                aria-hidden="true"
              >
                <MdFamilyRestroom className="text-4xl text-white"/>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-cyan-500 pb-2 inline-block">
                Guardería con enfoque familiar
              </h3>

              <p className="text-gray-600 font-medium leading-7">
                En El mundo de Gru, nuestro nido aspira a forjar una estrecha relación no solo 
                con los pequeños sino también con las familias para contribuir con la formación integral, 
                creando una comunidad comprometida con el desarrollo de cada niño.
              </p>
            </div>
          </Reveal>

          {/* ARTICLE 2 */}
          <Reveal as="article" variant="fromFarBelow" delay={650} className="group">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center h-full border-2 border-amber-400 hover:-translate-y-2">
              <div 
                className="w-20 h-20 bg-amber-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                aria-hidden="true"
              >
                <LuBrain className="text-4xl text-white"/>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-amber-400 pb-2 inline-block">
                Estimulación temprana por proyectos
              </h3>

              <p className="text-gray-600 font-medium leading-7">
                En nuestro nido, aplicamos una metodología de estimulación temprana basada en 
                proyectos que potencia la curiosidad natural de los niños. A través del juego, 
                la exploración y la reflexión, desarrollan pensamiento crítico, creatividad y autonomía.
              </p>
            </div>
          </Reveal>

          {/* ARTICLE 3 */}
          <Reveal as="article" variant="fromFarBelow" delay={800} className="group">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center h-full border-2 border-orange-400 hover:-translate-y-2">
              <div 
                className="w-20 h-20 bg-orange-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                aria-hidden="true"
              >
                <FaHome className="text-4xl text-white"/>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-orange-400 pb-2 inline-block">
                Equipado para estimulación
              </h3>

              <p className="text-gray-600 font-medium leading-7">
                Creemos que el ambiente es un educador más. Por eso, diseñamos espacios seguros, 
                acogedores y estimulantes donde cada rincón invita a descubrir, crear y compartir 
                en un entorno óptimo para el aprendizaje.
              </p>
            </div>
          </Reveal>

        </div>
      </div>      
    </section>
  );
}
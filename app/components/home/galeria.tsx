import { FaChild, FaPaintBrush, FaBookOpen, FaChalkboardTeacher } from "react-icons/fa";
import type { CarouselItem } from "@/utils/carousel";
import SectionHeader from "@/components/section-header";
import Reveal from "@/utils/reveal";
import GaleriaCarousel from "./galeria-carousel";

const galleryItems: CarouselItem[] = [
  {
    title: "Arenero de juegos para estimulación sensorial",
    id: 1,
    icon: <FaChild className="text-xl" />,
    image: "/images/carrusel/arenero.JPG",
  },
  {
    title: "Aulas educativas equipadas para estimulación temprana",
    id: 2,
    icon: <FaBookOpen className="text-xl" />,
    image: "/images/carrusel/salon-de-juegos.JPG",
  },
  {
    title: "Docentes especializados",
    id: 4,
    icon: <FaChalkboardTeacher className="text-xl" />,
    image: "/images/carrusel/docente2.JPG",
  },
  {
    title: "Promovemos autonomía e independencia",
    id: 3,
    icon: <FaPaintBrush className="text-xl" />,
    image: "/images/carrusel/lavamanos.JPG",
  },
];

export default function Galeria() {
  return (
    <section
      className="bg-white px-4 py-20 md:py-28"
      aria-labelledby="galeria-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="galeria-heading" title="Galería">
          Conoce nuestras instalaciones de guardería, espacios de estimulación
          temprana y el ambiente de aprendizaje que ofrecemos en nuestro nido
        </SectionHeader>

        {/* CAROUSEL */}
        <Reveal
          variant="settle"
          role="region"
          aria-label="Carrusel de imágenes del nido infantil"
        >
          <GaleriaCarousel
            items={galleryItems}
            baseWidth={1152}
            baseHeight={576}
            autoplay={true}
            autoplayDelay={5000}
            pauseOnHover={true}
            loop={true}
          />
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { MdOutlineToys } from "react-icons/md";
import { FaUtensils } from "react-icons/fa";
import { FaHeart, FaAppleAlt } from "react-icons/fa";
import Image from "next/image";
import { useEffect, useRef, useState } from 'react';

export default function ServiciosExtra() {
  const contentRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target === contentRef.current) {
          setTimeout(() => {
            setIsVisible(true);
          }, 300);
        }
      });
    }, observerOptions);

    if (contentRef.current) observer.observe(contentRef.current);

    return () => observer.disconnect();
  }, []);
  return (
    <div>
      <article className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 lg:p-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div 
                  className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center"
                  aria-hidden="true"
                >
                  <MdOutlineToys className="text-2xl text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-800">
                    Guardería
                  </h2>
                  <div className="w-16 h-0.5 bg-cyan-500 mt-1" role="presentation"></div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed font-medium text-lg">
                Acogemos a los niños en nuestra guardería con amor y respeto, fomentando su autonomía y confianza en sí mismos. Entre juegos, 
                risas y momentos de exploración, construimos a lo largo del día lazos de amistad que fortalecen su desarrollo 
                emocional y social en nuestro nido.
              </p>
              <div className="flex items-center gap-3 bg-cyan-50 p-4 rounded-lg">
                <FaHeart className="text-cyan-500 text-xl" aria-hidden="true" />
                <span className="text-cyan-700 font-semibold">Atención personalizada</span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-2xl transform rotate-3 scale-105" role="presentation"></div>
              <Image
                src="/images/servicios/guarderia/guarderia.JPG"
                alt="Servicio de guardería del nido infantil con niños jugando y explorando en ambiente seguro"
                className="relative w-full h-80 lg:h-96 rounded-2xl shadow-lg object-cover transform -rotate-1 hover:rotate-0 transition-transform duration-300"
                width={800}
                height={600}
                sizes="(min-width: 1298px) calc(50vw - 73px), (min-width: 1024px) 576px, (min-width: 546px) calc(100vw - 66px), 480px"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </article>

      <article className="mb-20">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 lg:p-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

            <div className="relative order-2 lg:order-1">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl transform -rotate-3 scale-105" role="presentation"></div>
              <Image
                src="/images/servicios/comedor/comedor.JPG"
                alt="Comedor nutritivo del nido infantil con alimentación balanceada supervisada por nutricionista"
                className="relative w-full h-80 lg:h-96 rounded-2xl shadow-lg object-cover transform rotate-1 hover:rotate-0 transition-transform duration-300"
                width={800}
                height={600}
                sizes="(min-width: 1298px) calc(50vw - 73px), (min-width: 1024px) 576px, (min-width: 546px) calc(100vw - 66px), 480px"
                loading="lazy"
              />
            </div>

            <div 
              ref={contentRef}
              className={`space-y-6 order-1 lg:order-2 transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-8'
              }`}
            >
              <div className="flex items-center gap-4">
                <div 
                  className="w-16 h-16 bg-amber-400 rounded-full flex items-center justify-center"
                  aria-hidden="true"
                >
                  <FaUtensils className="text-2xl text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-800">
                    Comedor
                  </h2>
                  <div className="w-16 h-0.5 bg-amber-400 mt-1" role="presentation"></div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed font-medium text-lg">
                Ofrecemos comida diaria en nuestro nido con proteínas, carbohidratos y grasas saludables para el crecimiento de tu hijo, complementando 
                su desarrollo cognitivo. Los menús son recomendados por una nutricionista especializada en niños.
              </p>
              <div className="flex items-center gap-3 bg-amber-50 p-4 rounded-lg">
                <FaAppleAlt className="text-amber-500 text-xl" aria-hidden="true" />
                <span className="text-amber-700 font-semibold">Menús balanceados y nutritivos</span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
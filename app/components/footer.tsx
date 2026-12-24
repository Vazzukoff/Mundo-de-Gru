import Link from "next/link";
import { FaLocationDot } from 'react-icons/fa6';
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaTiktok, FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer 
      className="border-t border-ink/10 bg-white px-4"
      role="contentinfo"
    >
      <div className="mx-auto max-w-6xl pt-14 pb-24 md:pt-16 md:pb-12">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          
          {/* Redes Sociales */}
          <div>
            <h3 className="mb-5 font-bold text-ink">
              Síguenos en Redes Sociales
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.instagram.com/elmundodegru_"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Síguenos en Instagram - Nido Infantil El Mundo de Gru"
                  className="group inline-flex items-center gap-3 text-ink-soft"
                >
                  <FaSquareInstagram className="text-xl text-ink" aria-hidden="true" />
                  <span className="link-line">Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/nidoelmundodegru"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visita nuestra página de Facebook - Guardería El Mundo de Gru"
                  className="group inline-flex items-center gap-3 text-ink-soft"
                >
                  <FaFacebook className="text-xl text-ink" aria-hidden="true" />
                  <span className="link-line">Facebook</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@nidoelmundodegru_"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Míranos en TikTok - Nido Infantil El Mundo de Gru"
                  className="group inline-flex items-center gap-3 text-ink-soft"
                >
                  <FaTiktok className="text-xl text-ink" aria-hidden="true" />
                  <span className="link-line">TikTok</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Navegación */}
          <nav 
            aria-label="Navegación del pie de página"
          >
            <h3 className="mb-5 font-bold text-ink">
              <Link 
                href="/" 
                className="link-line [--line-color:var(--color-block-r)]"
                aria-label="El Mundo de Gru - Nido Infantil"
              >
                El mundo de Gru
              </Link>
            </h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/" 
                  className="link-line text-ink-soft"
                  aria-label="Ir a la página de inicio"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link 
                  href="/servicios" 
                  className="link-line text-ink-soft [--line-color:var(--color-block-r)]"
                  aria-label="Ver servicios de guardería y estimulación temprana"
                >
                  Servicios
                </Link>
              </li>
              <li>
                <Link 
                  href="/contacto" 
                  className="link-line text-ink-soft [--line-color:var(--color-block-u)]"
                  aria-label="Contactar con el nido infantil"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </nav>
  
          {/* Información de Contacto */}
          <address className="not-italic">
            <h3 className="mb-5 font-bold text-ink">
              Contáctanos
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="http://wa.me/51968275363"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Llámanos al teléfono +51 968 275 363"
                  className="group inline-flex items-center gap-3 text-ink-soft [--line-color:var(--color-block-u)]"
                >
                  <FaPhoneAlt className="text-lg text-ink" aria-hidden="true" />
                  <span className="link-line">+51 968 275 363</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/place/Nido+El+Mundo+de+GRU/@-12.0953743,-77.0624951,719m/data=!3m2!1e3!4b1!4m6!3m5!1s0x9105c9c112bbd7fd:0x691aad9376ccb075!8m2!3d-12.0953743!4d-77.0624951!16s%2Fg%2F11rqrm6krr?entry=ttu"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ubicación del nido infantil: Jirón Trujillo 370, Magdalena del Mar, Lima"
                  className="group inline-flex items-center gap-3 text-ink-soft [--line-color:var(--color-block-u)]"
                >
                  <FaLocationDot className="text-lg text-ink" aria-hidden="true" />
                  <span className="link-line">Jirón Trujillo 370, Magdalena del Mar</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:nidoelmundodegru@gmail.com"
                  aria-label="Envíanos un correo a nidoelmundodegru@gmail.com"
                  className="group inline-flex items-center gap-3 text-ink-soft [--line-color:var(--color-block-u)]"
                >
                  <MdOutlineMailOutline className="text-lg text-ink" aria-hidden="true" />
                  <span className="link-line">nidoelmundodegru@gmail.com</span>
                </a>
              </li>
            </ul>
          </address>
        </div>

        {/* Copyright y descripción SEO */}
        <div className="mt-12 border-t border-ink/10 pt-8">
          <p className="max-w-3xl text-sm leading-relaxed text-pretty text-ink-soft">
              <strong className="text-ink">El Mundo de Gru</strong> - Nido infantil y guardería especializada en estimulación temprana 
              ubicada en Magdalena del Mar, Lima. Ofrecemos educación inicial de calidad con programas 
              personalizados para el desarrollo integral de niños de 0 a 5 años.
          </p>
          <p className="mt-4 text-sm text-ink-soft">
            © 2027 El mundo de Gru - Nido Infantil. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

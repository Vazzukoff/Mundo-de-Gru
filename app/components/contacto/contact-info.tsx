import { MdOutlineMailOutline } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import IconBlock from "@/components/icon-block";

export default function ContactInfo() {
  return (
    <div className="rounded-3xl bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-bold tracking-[-0.01em] text-ink">
        Información de contacto
      </h2>
      <ul className="mt-7 space-y-6">
        <li className="flex items-center gap-4">
          <IconBlock color="g">
            <FaLocationDot className="text-lg" />
          </IconBlock>
          <div>
            <h3 className="font-semibold text-ink">Dirección</h3>
            <a
              href="https://www.google.com/maps/place/Nido+El+Mundo+de+GRU/@-12.0953743,-77.0624951,719m/data=!3m2!1e3!4b1!4m6!3m5!1s0x9105c9c112bbd7fd:0x691aad9376ccb075!8m2!3d-12.0953743!4d-77.0624951!16s%2Fg%2F11rqrm6krr?entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
              className="link-line text-ink-soft"
            >
              Jirón Trujillo 370, Magdalena del Mar
            </a>
          </div>
        </li>
        <li className="flex items-center gap-4">
          <IconBlock color="r">
            <FaPhoneAlt className="text-lg" />
          </IconBlock>
          <div>
            <h3 className="font-semibold text-ink">WhatsApp</h3>
            <a
              href="http://wa.me/51968275363"
              className="link-line text-ink-soft [--line-color:var(--color-block-r)]"
            >
              +51 968 275 363
            </a>
          </div>
        </li>
        <li className="flex items-center gap-4">
          <IconBlock color="u">
            <MdOutlineMailOutline className="text-lg" />
          </IconBlock>
          <div>
            <h3 className="font-semibold text-ink">Email</h3>
            <span className="wrap-anywhere text-ink-soft">nidoelmundodegru@gmail.com</span>
          </div>
        </li>
      </ul>
    </div>
  );
};
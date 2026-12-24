import { FaFacebook, FaTiktok } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";

export default function SocialMedia() {
  return (
    <div className="rounded-3xl bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-bold tracking-[-0.01em] text-ink">
        Nuestras redes sociales
      </h2>
      <ul className="mt-6 space-y-4">
        <li>
          <a
            href="https://www.instagram.com/nidoelmundodegru"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 text-ink-soft"
          >
            <FaSquareInstagram className="text-2xl text-ink" aria-hidden="true" />
            <span className="link-line">Instagram</span>
          </a>
        </li>
        <li>
          <a
            href="https://www.facebook.com/nidoelmundodegru"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 text-ink-soft"
          >
            <FaFacebook className="text-2xl text-ink" aria-hidden="true" />
            <span className="link-line">Facebook</span>
          </a>
        </li>
        <li>
          <a
            href="https://www.tiktok.com/@nidoelmundodegru_"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 text-ink-soft"
          >
            <FaTiktok className="text-2xl text-ink" aria-hidden="true" />
            <span className="link-line">TikTok</span>
          </a>
        </li>
      </ul>
    </div>
  );
};


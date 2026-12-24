import Image from "next/image";

export default function Wapp () {
  return (
    <a
      href="http://wa.me/51968275363"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-50 rounded-full shadow-[0_8px_24px_rgb(43_26_82/0.22)] transition-[scale] duration-300 ease-soft hover:scale-106 active:scale-97 md:right-8 md:bottom-8"
    >
      <Image
        src="/assets/wapp.png"
        alt="WhatsApp Icon"
        className="size-14 rounded-full md:size-15"
        width={60}
        height={60}
        loading="eager"
      />
    </a>
  );
}

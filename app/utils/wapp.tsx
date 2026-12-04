import Image from "next/image";

export default function Wapp () {
  return (
    <a
      href="http://wa.me/51968275363"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Image
        src="/assets/wapp.png"
        alt="WhatsApp Icon"
        className="fixed bottom-12 right-12 w-21 h-20 rounded-full shadow-lg transition-transform transform hover:scale-110 z-50 hover:shadow-2xl hover:rotate-12 duration-300"
        width={80}
        height={80}
        loading="eager"
      />
    </a>
  );
}
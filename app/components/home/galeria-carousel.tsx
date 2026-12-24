"use client";

import dynamic from "next/dynamic";
import type { CarouselProps } from "@/utils/carousel";

// Cargar Carousel solo en cliente (IMPORTANTE)
// (next/dynamic with ssr: false is only allowed inside a Client Component,
// so this thin wrapper lets the Galería section stay a Server Component.)
const Carousel = dynamic(() => import("@/utils/carousel"), {
  ssr: false,
  // Same frame as the carousel, so the page does not grow when it loads.
  loading: () => (
    <div className="pb-31">
      <div className="aspect-4/3 w-full rounded-3xl bg-mist sm:aspect-2/1" />
    </div>
  ),
});

export default function GaleriaCarousel(props: CarouselProps) {
  return <Carousel {...props} />;
}

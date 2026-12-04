"use client";

import dynamic from "next/dynamic";
import type { CarouselProps } from "@/utils/carousel";

// Cargar Carousel solo en cliente (IMPORTANTE)
// (next/dynamic with ssr: false is only allowed inside a Client Component,
// so this thin wrapper lets the Galería section stay a Server Component.)
const Carousel = dynamic(() => import("@/utils/carousel"), { ssr: false });

export default function GaleriaCarousel(props: CarouselProps) {
  return <Carousel {...props} />;
}

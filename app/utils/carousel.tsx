"use client";

import { useEffect, useState, useRef, type JSX, type ReactNode } from "react";
import { motion, MotionConfig, useMotionValue, useReducedMotion } from "framer-motion";
import type { PanInfo } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Image from "next/image";
import IconBlock, { type BlockColor } from "@/components/icon-block";

export interface CarouselItem {
  title: string;
  id: number;
  icon?: ReactNode;
  image?: string;
}

export interface CarouselProps {
  items: CarouselItem[];
  baseHeight?: number;
  baseWidth?: number;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  loop?: boolean;
}

const DRAG_BUFFER = 50;
const VELOCITY_THRESHOLD = 500;
const GAP = 16;
const PAGE_MARGIN = 32;
// Critically damped: the track glides to its place without bouncing.
const SPRING_OPTIONS = { type: "spring" as const, stiffness: 200, damping: 28 };

// Phones get a taller 4:3 frame; wider screens use the shape set by the props.
const getHeight = (width: number, ratio: number) =>
  width * (window.innerWidth < 640 ? 3 / 4 : ratio);

const ARROW_CLASSES =
  "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-[0_6px_18px_rgb(43_26_82/0.18)] transition-[scale] duration-300 ease-soft hover:scale-108 active:scale-95 sm:size-12";

const BLOCK_COLORS = ["g", "r", "u"] as const satisfies readonly BlockColor[];
const DOT_CLASSES = {
  g: "bg-block-g",
  r: "bg-block-r -rotate-6",
  u: "bg-block-u rotate-6",
};

export default function Carousel({
  items,
  baseWidth = 300,
  baseHeight = 300,
  autoplay = false,
  autoplayDelay = 3000,
  pauseOnHover = false,
  loop = false,
}: CarouselProps): JSX.Element {
  const getInitialDimensions = () => {
    if (typeof window === 'undefined') return { width: baseWidth, height: baseHeight };
    const viewportWidth = window.innerWidth;
    const containerWidth = Math.min(viewportWidth - PAGE_MARGIN, baseWidth);
    return { width: containerWidth, height: getHeight(containerWidth, baseHeight / baseWidth) };
  };

  const [dimensions, setDimensions] = useState(getInitialDimensions);
  const itemWidth = dimensions.width;
  const trackItemOffset = itemWidth + GAP;

  const carouselItems = loop ? [...items, items[0]] : items;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const x = useMotionValue(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isResetting, setIsResetting] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const width = Math.min(containerRef.current.offsetWidth, baseWidth);
        setDimensions({ width, height: getHeight(width, baseHeight / baseWidth) });
      }
    };

    updateDimensions();

    let timeoutId: NodeJS.Timeout;
    const debouncedUpdate = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(updateDimensions, 100);
    };

    window.addEventListener('resize', debouncedUpdate);
    return () => {
      window.removeEventListener('resize', debouncedUpdate);
      clearTimeout(timeoutId);
    };
  }, [baseWidth, baseHeight]);

  useEffect(() => {
    // The whole carousel pauses it, so it never moves on right after a click
    // on the arrows or the dots.
    if (pauseOnHover && rootRef.current) {
      const container = rootRef.current;
      const handleMouseEnter = () => setIsHovered(true);
      const handleMouseLeave = () => setIsHovered(false);
      container.addEventListener("mouseenter", handleMouseEnter);
      container.addEventListener("mouseleave", handleMouseLeave);
      return () => {
        container.removeEventListener("mouseenter", handleMouseEnter);
        container.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, [pauseOnHover]);

  useEffect(() => {
    // No autoplay when the OS asks to reduce motion.
    if (autoplay && !prefersReducedMotion && (!pauseOnHover || !isHovered)) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev === items.length - 1 && loop) return prev + 1;
          if (prev === carouselItems.length - 1) return loop ? 0 : prev;
          return prev + 1;
        });
      }, autoplayDelay);
      return () => clearInterval(timer);
    }
  }, [
    autoplay,
    autoplayDelay,
    isHovered,
    loop,
    items.length,
    carouselItems.length,
    pauseOnHover,
    prefersReducedMotion,
  ]);

  // After the loop jumps back to the first slide, keep transitions instant
  // for 50 ms so the jump is not animated.
  useEffect(() => {
    if (!isResetting) return;
    const timer = setTimeout(() => setIsResetting(false), 50);
    return () => clearTimeout(timer);
  }, [isResetting]);

  const effectiveTransition = isResetting ? { duration: 0 } : SPRING_OPTIONS;

  const handleAnimationComplete = () => {
    if (loop && currentIndex === carouselItems.length - 1) {
      setIsResetting(true);
      x.set(0);
      setCurrentIndex(0);
    }
  };

  const handleNext = () => {
    if (loop && currentIndex === items.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex((prev) =>
        Math.min(prev + 1, carouselItems.length - 1)
      );
    }
  };

  const handlePrevious = () => {
    if (loop && currentIndex === 0) {
      setCurrentIndex(items.length - 1);
    } else {
      setCurrentIndex((prev) => Math.max(prev - 1, 0));
    }
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo): void => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;
    if (offset < -DRAG_BUFFER || velocity < -VELOCITY_THRESHOLD) {
      handleNext();
    } else if (offset > DRAG_BUFFER || velocity > VELOCITY_THRESHOLD) {
      handlePrevious();
    }
  };

  // The slide on screen (the loop's trailing copy of the first one counts as the first).
  const activeIndex = currentIndex % items.length;
  const activeItem = items[activeIndex];
  const colorOf = (index: number) => BLOCK_COLORS[index % BLOCK_COLORS.length];

  const dragProps = loop
    ? {}
    : {
        dragConstraints: {
          left: -trackItemOffset * (carouselItems.length - 1),
          right: 0,
        },
      };

  return (
    // reducedMotion="user": springs and scale animations jump straight to
    // their end state when the OS asks to reduce motion.
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="relative w-full max-w-full" style={{ maxWidth: `${baseWidth}px` }}>
        <div className="relative">
          <div
            ref={containerRef}
            className="relative w-full overflow-hidden rounded-3xl bg-mist"
            style={{ height: `${dimensions.height}px` }}
          >
            <motion.div
              className="flex h-full cursor-grab active:cursor-grabbing"
              drag="x"
              {...dragProps}
              style={{ width: itemWidth, gap: `${GAP}px`, x }}
              onDragEnd={handleDragEnd}
              animate={{ x: -(currentIndex * trackItemOffset) }}
              transition={effectiveTransition}
              onAnimationComplete={handleAnimationComplete}
            >
              {/* Slides never animate by themselves (only the track moves). */}
              {carouselItems.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="relative shrink-0 overflow-hidden rounded-3xl"
                  style={{
                    width: itemWidth,
                    height: dimensions.height,
                  }}
                >
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.title}
                      className="pointer-events-none size-full object-cover"
                      // The 3:2 photo has to cover the slide in both directions.
                      width={Math.ceil(Math.max(dimensions.width, dimensions.height * 1.5))}
                      height={Math.ceil(dimensions.height)}
                      loading="eager"
                    />
                  )}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Controles */}
          <button
            onClick={handlePrevious}
            aria-label="Imagen anterior"
            className={`left-3 sm:left-5 ${ARROW_CLASSES}`}
          >
            <FaChevronLeft aria-hidden="true" />
          </button>

          <button
            onClick={handleNext}
            aria-label="Imagen siguiente"
            className={`right-3 sm:right-5 ${ARROW_CLASSES}`}
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>

        {/* Info del item: al cambiar la clave, la entrada se repite */}
        <div
          key={activeIndex}
          className="mt-7 flex min-h-14 animate-rise items-center justify-center gap-4 px-2 [animation-duration:600ms]"
        >
          {activeItem.icon && <IconBlock color={colorOf(activeIndex)}>{activeItem.icon}</IconBlock>}
          <h3 className="text-lg leading-snug font-bold tracking-[-0.01em] text-balance text-ink sm:text-2xl">
            {activeItem.title}
          </h3>
        </div>

        {/* Indicadores */}
        <div className="mt-5 flex justify-center">
          {items.map((_, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={index}
                aria-label={`Ir a la imagen ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex size-8 cursor-pointer items-center justify-center rounded-lg"
                onClick={() => setCurrentIndex(index)}
              >
                <span
                  className={`size-3.5 rounded-sm transition-[scale,rotate] duration-500 ease-soft ${
                    isActive
                      ? DOT_CLASSES[colorOf(index)]
                      : "scale-60 bg-ink/25 group-hover:scale-80"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </MotionConfig>
  );
}

"use client";

import { useCallback, useState, type HTMLAttributes, type ReactNode } from "react";

// Entrance animations: [classes before entering, classes after entering].
// Only opacity and transforms change, so the layout never moves (no CLS).
// The "before" classes are motion-safe: when the OS asks to reduce motion,
// the element starts in its final state, so nothing moves when it enters.
const VARIANTS = {
  fromAbove: ["motion-safe:opacity-0 motion-safe:-translate-y-8", "opacity-100 translate-y-0"],
  fromBelow: ["motion-safe:opacity-0 motion-safe:translate-y-8", "opacity-100 translate-y-0"],
  fromFarBelow: ["motion-safe:opacity-0 motion-safe:translate-y-12", "opacity-100 translate-y-0"],
  fromLeft: ["motion-safe:opacity-0 motion-safe:-translate-x-8", "opacity-100 translate-x-0"],
  fromRight: ["motion-safe:opacity-0 motion-safe:translate-x-8", "opacity-100 translate-x-0"],
  divider: ["motion-safe:opacity-0 motion-safe:scale-x-0", "opacity-100 scale-x-100"],
} as const;

// Same trigger the sections always used: as soon as the element reaches the
// viewport, ignoring its bottom 50px.
const OBSERVER_OPTIONS: IntersectionObserverInit = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

type RevealProps = Omit<HTMLAttributes<HTMLElement>, "className" | "children"> & {
  as?: "article" | "div" | "h2" | "p";
  variant: keyof typeof VARIANTS;
  /** Milliseconds between entering the viewport and starting the animation. */
  delay: number;
  className: string;
  children?: ReactNode;
};

/**
 * Renders `as` with `className` and animates it in the first time it scrolls
 * into view. The only client-side piece of the sections, which stay Server
 * Components: one observer per element, released after it fires.
 */
export default function Reveal({
  as: Tag = "div",
  variant,
  delay,
  className,
  children,
  ...rest
}: RevealProps) {
  const [entered, setEntered] = useState(false);

  // Ref callback with cleanup (React 19): observes the element while mounted.
  const observe = useCallback(
    (element: HTMLElement | null) => {
      if (!element) return;

      let timer: ReturnType<typeof setTimeout> | undefined;
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        timer = setTimeout(() => setEntered(true), delay);
      }, OBSERVER_OPTIONS);
      observer.observe(element);

      return () => {
        observer.disconnect();
        clearTimeout(timer);
      };
    },
    [delay],
  );

  const [before, after] = VARIANTS[variant];
  return (
    <Tag
      ref={observe}
      {...rest}
      className={`${className} transition-all duration-700 ${entered ? after : before}`}
    >
      {children}
    </Tag>
  );
}

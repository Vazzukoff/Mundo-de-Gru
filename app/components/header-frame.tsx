"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The <header> element. It sets data-scrolled as soon as the page leaves its
 * top, using an observed marker instead of a scroll listener.
 */
export default function HeaderFrame({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const markerRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;

    const observer = new IntersectionObserver(([entry]) => {
      setScrolled(!entry.isIntersecting);
    });
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={markerRef} aria-hidden="true" className="absolute top-0 h-8 w-px" />
      <header role="banner" data-scrolled={scrolled || undefined} className={className}>
        {children}
      </header>
    </>
  );
}

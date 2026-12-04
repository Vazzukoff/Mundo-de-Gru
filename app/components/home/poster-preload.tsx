"use client";

import { preload } from "react-dom";

// Preloads the hero poster (the LCP element) from <head> with high priority,
// instead of waiting for the <video> to be parsed. It is a Client Component on
// purpose: a preload from a Server Component also travels in the RSC payload of
// "/", so every page that prefetches the home link would download the poster.
export default function PosterPreload({ href }: { href: string }) {
  preload(href, { as: "image", fetchPriority: "high" });
  return null;
}

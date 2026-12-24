import type { ReactNode } from "react";

// The colors and tilts of the logo's three letter blocks.
const BLOCKS = {
  g: "bg-block-g",
  r: "bg-block-r -rotate-3",
  u: "bg-block-u rotate-3",
} as const;

export type BlockColor = keyof typeof BLOCKS;

/** Decorative icon on one of the logo's blocks. */
export default function IconBlock({
  color,
  children,
}: {
  color: BlockColor;
  children: ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex size-12 shrink-0 items-center justify-center rounded-xl text-xl text-ink ${BLOCKS[color]}`}
    >
      {children}
    </div>
  );
}

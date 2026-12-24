import type { ReactNode } from "react";
import Reveal from "@/utils/reveal";

// The three blocks of the logo, reduced to a mark that sits under each title.
const BLOCKS = [
  "bg-block-g",
  "bg-block-r -rotate-6 delay-90",
  "bg-block-u rotate-6 delay-180",
];

type SectionHeaderProps = {
  title: string;
  /** Id of the heading, for the section's aria-labelledby. */
  id?: string;
  /** Page titles use h1 and are visible from the first paint (no entrance). */
  as?: "h1" | "h2";
  children?: ReactNode;
};

/** Title, mark and optional introduction shared by every section. */
export default function SectionHeader({
  title,
  id,
  as: Heading = "h2",
  children,
}: SectionHeaderProps) {
  const isPageTitle = Heading === "h1";
  const content = (
    <>
      <Heading
        id={id}
        className={`font-bold tracking-[-0.02em] text-balance text-ink ${
          isPageTitle
            ? "text-4xl leading-[1.1] md:text-6xl"
            : "text-3xl leading-[1.15] md:text-[2.75rem]"
        }`}
      >
        {title}
      </Heading>
      <div aria-hidden="true" className="mt-5 flex justify-center gap-1.5 md:mt-6">
        {BLOCKS.map((block) => (
          <span
            key={block}
            className={`size-2.5 rounded-[3px] ${block} ${
              isPageTitle
                ? ""
                : "transition-[scale] duration-700 ease-soft motion-safe:group-not-data-entered/title:scale-0"
            }`}
          />
        ))}
      </div>
      {children && (
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-balance text-ink-soft md:mt-6">
          {children}
        </p>
      )}
    </>
  );

  const className = "mb-12 text-center md:mb-16";
  return isPageTitle ? (
    <header className={className}>{content}</header>
  ) : (
    <Reveal as="header" className={`group/title ${className}`}>
      {content}
    </Reveal>
  );
}

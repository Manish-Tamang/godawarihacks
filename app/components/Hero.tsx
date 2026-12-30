import type { ReactNode } from "react";
import Image from "next/image";
import { EncryptedText } from "./ui/encrypted-text";
import { PortableTextContent } from "./PortableTextContent";
import { Button } from "./ui/button";
import { GridPattern } from "./ui/patterns";
import type { RichTextValue } from "@/sanity/lib/portable-text";

interface HeroProps {
  title?: string;
  tagline?: RichTextValue;
  subtitle?: RichTextValue;
  collegeName?: string;
  collegeUrl?: string;
  isRegistrationOpen?: boolean;
  actions?: ReactNode;
  background: { src: string; width: number; height: number; alt?: string };
}

// Staggered entrance shared by every line of the hero; each element sets its
// own `--offset` and `animation-delay`.
const REVEAL =
  "animate-slide-up-fade [animation-duration:1s] [animation-fill-mode:both] motion-reduce:animate-fade-in";

export function Hero({
  title,
  tagline,
  subtitle,
  collegeName,
  collegeUrl,
  isRegistrationOpen = false,
  actions,
  background,
}: HeroProps) {
  return (
    <section className="grid-section relative overflow-clip px-4">
      <div className="relative z-0 mx-auto max-w-grid-width px-4 pb-20 pt-16 sm:px-12">
        <HeroBackdrop background={background} />

        <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center px-4 text-center">
          <a
            href={collegeUrl || "https://www.facebook.com/sushmagodawari"}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 rounded-full bg-neutral-200 py-1 pl-1 pr-4 text-sm font-medium text-neutral-800 transition-colors duration-75 [--offset:10px] hover:bg-neutral-300 ${REVEAL}`}
          >
            <Image
              className="size-6 rounded-full"
              src="/sushma-logo.jpg"
              alt="Sushma Godawari College Logo"
              width={24}
              height={24}
            />
            {collegeName || "Sushma Godawari College"} Presents
          </a>

          <h1
            className={`mt-5 text-pretty text-center font-display text-4xl font-medium text-neutral-900 [--offset:20px] [animation-delay:100ms] sm:text-5xl sm:leading-[1.15] md:text-6xl ${REVEAL}`}
          >
            <EncryptedText
              text={title || "Godawari <Hacks/>"}
              encryptedClassName="text-neutral-400"
              revealedClassName="text-brand"
              revealDelayMs={50}
            />
          </h1>

          <div
            className={`mt-6 max-w-xl text-pretty text-base text-neutral-800 [--offset:10px] [animation-delay:200ms] sm:text-lg ${REVEAL}`}
          >
            {tagline ? (
              <PortableTextContent value={tagline} />
            ) : (
              <p>
                Join highschool teams of passionate students for an epic 24-hour
                coding hackathon at Sushma Godawari College.
              </p>
            )}
          </div>

          <div
            className={`mt-2 max-w-lg text-pretty text-sm text-neutral-600 [--offset:10px] [animation-delay:250ms] sm:text-base ${REVEAL}`}
          >
            {subtitle ? (
              <PortableTextContent value={subtitle} />
            ) : (
              <p>
                A student-driven hackathon inspiring teens to explore, build,
                and innovate with technology. Sushma Godawari College, Itahari,
                Nepal.
              </p>
            )}
          </div>
        </div>

        <div
          className={`relative mx-auto mt-10 flex max-w-fit gap-2 [--offset:5px] [animation-delay:300ms] ${REVEAL}`}
        >
          {actions ?? (
            <Button href="/register" disabled={!isRegistrationOpen}>
              {isRegistrationOpen ? "Register Now" : "Registration Closed"}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * The faded event photo plus the line grid: inside the column the grid
 * clears behind the copy, outside it the grid fans out into the margins.
 */
function HeroBackdrop({ background }: Pick<HeroProps, "background">) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(45%_70%_at_50%_0%,black,transparent)]">
        <Image
          src={background.src}
          alt={background.alt || ""}
          width={background.width}
          height={background.height}
          priority
          sizes="1080px"
          className="size-full object-cover opacity-[0.45] grayscale"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 border-x border-grid-border [mask-image:linear-gradient(transparent,black)]" />
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[1800px] -translate-x-1/2 [mask-image:linear-gradient(transparent,black)]">
        <div className="absolute inset-x-[360px] inset-y-0">
          <GridPattern
            x={0}
            y={0}
            strokeWidth={2}
            className="inset-[unset] bottom-0 right-full h-[600px] w-[360px] text-grid-border/60 [mask-image:linear-gradient(90deg,transparent,black)]"
          />
          <GridPattern
            y={0}
            strokeWidth={2}
            className="inset-[unset] bottom-0 left-full h-[600px] w-[360px] text-grid-border/60 [mask-image:linear-gradient(270deg,transparent,black)]"
          />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-px inset-y-0 overflow-hidden [mask-composite:intersect] [mask-image:linear-gradient(transparent,black),radial-gradient(130%_50%_at_50%_100%,transparent,black)]">
        <GridPattern
          y={0}
          strokeWidth={2}
          className="inset-[unset] bottom-0 left-1/2 h-[600px] w-grid-width -translate-x-1/2 text-grid-border/60"
        />
      </div>
    </>
  );
}

import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { GridSection } from "./ui/grid-section";
import { SectionHeading } from "./ui/section-heading";
import { PortableTextContent } from "./PortableTextContent";
import type { RichTextValue } from "@/sanity/lib/portable-text";

interface PrizeData {
  _key: string;
  title: string;
  amount?: string;
  description?: string;
  icon?: { asset?: { _id: string; url: string } } | null;
  gradientFrom?: string;
  gradientTo?: string;
  gradient?: string;
  image?: string;
}

interface PrizePoolProps {
  title?: string;
  description?: RichTextValue | string;
  prizes?: PrizeData[];
}

const DEFAULT_PRIZES: PrizeData[] = [
  {
    _key: "winner",
    title: "Winner",
    amount: "रु. 60,000 Worth",
    gradient: "bg-gradient-to-t from-[#F7DF1E] to-[#FFF394]",
    image: "/icons/1st.png",
  },
  {
    _key: "second",
    title: "Second",
    amount: "रु. 30,000 Worth",
    gradient: "bg-gradient-to-t from-[#F8981D] to-[#FFD39B]",
    image: "/icons/2nd.png",
  },
  {
    _key: "third",
    title: "Third",
    amount: "रु. 10,000 Worth",
    gradient: "bg-gradient-to-t from-blue-500 to-blue-300",
    image: "/icons/3rd.png",
  },
  {
    _key: "participants",
    title: "All Participants",
    description: "Coding Stickers & Many More",
    gradient: "bg-gradient-to-t from-[#7852FA] to-[#BDAAFF]",
    image: "/icons/stickers.png",
  },
];

export function PrizePool({ title, description, prizes }: PrizePoolProps) {
  const items = prizes && prizes.length > 0 ? prizes : DEFAULT_PRIZES;

  return (
    <GridSection innerClassName="pt-10 sm:pt-20">
      <SectionHeading
        className="px-4 sm:px-10"
        title={title || "Prizes & Rewards"}
        description={
          typeof description === "string" ? (
            <p>{description}</p>
          ) : description ? (
            <PortableTextContent value={description} />
          ) : (
            <p>
              Compete for exciting prizes worth over NRs. 1,00,000 and amazing
              gift hampers
            </p>
          )
        }
      />

      <div className="mt-10 border-t border-grid-border sm:mt-20">
        <div className="grid grid-cols-2 gap-2 p-2 sm:gap-3 sm:p-3 lg:grid-cols-4">
          {items.map((prize) => {
            const gradient =
              prize.gradientFrom && prize.gradientTo
                ? `linear-gradient(to top, ${prize.gradientFrom}, ${prize.gradientTo})`
                : undefined;
            const iconSrc = prize.icon?.asset
              ? urlFor(prize.icon).width(200).height(200).url()
              : prize.image;

            return (
              <div
                key={prize._key}
                className={`flex select-none flex-col items-center justify-center gap-2 rounded-2xl px-4 py-8 text-center md:gap-3 md:py-10 ${prize.gradient ?? ""}`}
                style={gradient ? { background: gradient } : {}}
              >
                <div className="relative flex size-24 items-center justify-center">
                  {iconSrc ? (
                    <Image
                      src={iconSrc}
                      alt={prize.title}
                      width={100}
                      height={100}
                      className="relative object-contain"
                      draggable={false}
                    />
                  ) : null}
                </div>
                <p className="font-display text-lg font-semibold text-black">
                  {prize.title}
                </p>
                {prize.amount ? (
                  <p className="flex items-center gap-1.5 text-base font-bold text-black">
                    {prize.amount}
                    <PrizeWorthTooltip id={`prize-worth-${prize._key}`} />
                  </p>
                ) : (
                  <p className="text-sm font-bold text-black">
                    {prize.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </GridSection>
  );
}

function PrizeWorthTooltip({ id }: { id: string }) {
  return (
    <span className="group/tip relative inline-flex">
      <button
        type="button"
        aria-label="What prize worth means"
        aria-describedby={id}
        className="flex size-5 items-center justify-center rounded-full bg-black/10 text-black/70 outline-none transition-colors hover:bg-black/20 focus-visible:ring-2 focus-visible:ring-black/40"
      >
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true" className="size-3">
          <path d="M8 7v4.5" />
          <circle cx="8" cy="4.75" r=".6" fill="currentColor" stroke="none" />
        </svg>
      </button>
      <span
        role="tooltip"
        id={id}
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 translate-y-1 rounded-lg bg-neutral-900 px-3 py-2 text-left text-xs font-normal leading-5 text-white opacity-0 shadow-lg transition-[opacity,transform] group-hover/tip:translate-y-0 group-hover/tip:opacity-100 group-focus-within/tip:translate-y-0 group-focus-within/tip:opacity-100"
      >
        &ldquo;Worth&rdquo; is the total value of the prize, including gifts,
        goodies and other rewards. It is not the amount of cash given.
      </span>
    </span>
  );
}

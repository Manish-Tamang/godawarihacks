import { GridSection } from "./ui/grid-section";

interface StatItem {
  _key: string;
  number: string;
  label: string;
}

const FADE_MASK =
  "linear-gradient(to bottom, black 0%, black 30%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.15) 62%, transparent 75%)";

export function Stats({ stats }: { stats?: StatItem[] }) {
  const items = stats ?? [
    { _key: "1", number: "10", label: "Plus Teams" },
    { _key: "2", number: "24", label: "Hours of Grind" },
    { _key: "3", number: "02", label: "Days Session" },
  ];

  return (
    <GridSection>
      <dl className="grid grid-cols-1 divide-y divide-grid-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {items.map((stat, index) => (
          <div
            key={stat._key}
            className="relative flex h-44 animate-slide-up-fade flex-col-reverse items-center justify-start overflow-hidden pb-8 md:pb-9 [--offset:10px] [animation-duration:1s] [animation-fill-mode:both] motion-reduce:animate-fade-in md:h-52"
            style={{ animationDelay: `${600 + index * 100}ms` }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-5 select-none text-center font-display text-8xl font-bold leading-none tracking-tight tabular-nums text-transparent [-webkit-text-stroke:1.5px_theme(colors.brand.DEFAULT)] md:top-6 md:text-9xl"
              style={{ maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK }}
            >
              {stat.number}
            </span>
            <dt className="relative mt-1 text-sm font-medium text-neutral-600 md:text-base">
              {stat.label}
            </dt>
            <dd className="relative font-display text-3xl font-bold leading-none tracking-tight tabular-nums text-brand md:text-4xl">
              {stat.number}
            </dd>
          </div>
        ))}
      </dl>
    </GridSection>
  );
}

import type { ReactNode } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { GridSection } from "./ui/grid-section";
import {
  BuildingIcon,
  CalendarIcon,
  ChevronRightIcon,
  MapPinIcon,
} from "./icons/ui-icons";

interface VenueData {
  name: string;
  address?: string;
  city?: string;
  dates?: string;
  plusCode?: string;
  landmark?: string;
  mapUrl?: string;
  image?: {
    asset?: { _id: string; url: string; metadata?: { lqip?: string } };
    alt?: string;
  } | null;
}

export function Venue({ venue }: { venue?: VenueData | null }) {
  const imageSrc = venue?.image?.asset
    ? urlFor(venue.image).width(1400).height(800).url()
    : "/hall.jpg";

  return (
    <GridSection id="venue" innerClassName="p-2 sm:p-3">
      <div className="relative isolate flex min-h-[600px] flex-col justify-end overflow-hidden rounded-2xl md:min-h-[680px]">
        <Image
          src={imageSrc}
          alt={venue?.image?.alt || "Conference Venue"}
          fill
          className="-z-10 object-cover"
          sizes="(max-width: 1080px) 100vw, 1080px"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-neutral-950 via-neutral-900/75 via-45% to-transparent"
        />

        <div className="p-6 sm:p-10 md:p-12">
          <h2 className="text-pretty font-display text-3xl font-medium text-white sm:text-4xl md:text-5xl">
            Hackathon Venue
          </h2>
          <p className="mt-3 max-w-xl text-pretty text-base text-neutral-300 sm:text-lg">
            Everything you need to know to make it to the Hackathon.
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-8 border-t border-white/15 pt-8 md:grid-cols-3 md:gap-12">
            <VenueDetail icon={<BuildingIcon className="size-4" />} label="Venue">
              <p>{venue?.name || "Sushma Godawari College, Hall"}</p>
              <p>{venue?.address || "Itahari-6, Sunsari"}</p>
            </VenueDetail>
            <VenueDetail icon={<CalendarIcon className="size-4" />} label="Dates">
              <p>{venue?.dates || "26th - 27th December 2026"}</p>
            </VenueDetail>
            <VenueDetail icon={<MapPinIcon className="size-4" />} label="Location">
              <p>{venue?.plusCode || "M73G+JXP, Mahendra Hwy, Itahari 56705"}</p>
              <p>{venue?.landmark || "Near Itahari Stadium"}</p>
              {venue?.mapUrl && (
                <a
                  href={venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 inline-flex items-center text-sm font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  Open in Google Maps
                  <ChevronRightIcon className="ml-0.5 size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              )}
            </VenueDetail>
          </dl>
        </div>
      </div>
    </GridSection>
  );
}

function VenueDetail({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <dt className="flex items-center gap-2 text-sm font-medium text-neutral-400">
        {icon}
        {label}
      </dt>
      <dd className="mt-2 space-y-0.5 text-base text-neutral-100 sm:text-lg">
        {children}
      </dd>
    </div>
  );
}

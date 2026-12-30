import { GridPageLayout } from "./components/GridPageLayout";
import { UpcomingHome } from "./components/home/UpcomingHome";
import { CompletedHome } from "./components/home/CompletedHome";
import type { HomePageData } from "./components/home/types";
import type { ArchivePhoto } from "./components/ArchiveGallery";
import { EVENT_PHASE } from "./data/event";
import { REGISTRATION_OPEN } from "./data/registration";
import { sanityFetch } from "@/sanity/lib/fetch";
import { CURRENT_SEASON } from "@/sanity/lib/seasons";
import { ARCHIVE_PHOTOS_QUERY, HOME_PAGE_QUERY } from "@/sanity/lib/queries";
import { toPlainText } from "@/sanity/lib/portable-text";
import { urlFor } from "@/sanity/lib/image";
import type { Event, WithContext } from "schema-dts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  ...(EVENT_PHASE === "completed" && {
    description:
      "Godawari Hacks 2.0 is complete. See photos from the 24-hour highschool hackathon at Sushma Godawari College, Itahari, Nepal, on 26 and 27 December 2026.",
  }),
};

export default async function Home() {
  const homePage = await sanityFetch<HomePageData>({
    query: HOME_PAGE_QUERY,
    tags: ["homePage", "sponsor", "scheduleEvent", "venue", "teamMember"],
  });
  const venue = homePage?.venue;
  const isCompleted = EVENT_PHASE === "completed";
  const eventPhotos = isCompleted
    ? await sanityFetch<ArchivePhoto[]>({
        query: ARCHIVE_PHOTOS_QUERY,
        params: { season: CURRENT_SEASON },
        tags: ["archivePhoto"],
      })
    : [];

  const isRegistrationOpen =
    REGISTRATION_OPEN && homePage?.registrationStatus === "open";

  const heroBg = homePage?.heroBackground;
  const heroBgSrc = heroBg?.asset
    ? urlFor(heroBg).width(2300).auto("format").quality(80).url()
    : "/bg-hero.jpg";
  const heroBgDimensions = heroBg?.asset?.metadata?.dimensions;
  const heroBgWidth = heroBgDimensions?.width ?? 4032;
  const heroBgHeight = heroBgDimensions?.height ?? 1131;

  const jsonLd: WithContext<Event> = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: homePage?.title || "Godawari Hacks",
    description:
      toPlainText(homePage?.tagline) ||
      "Join highschool teams of passionate students for an epic 24-hour coding hackathon.",
    startDate: homePage?.startDate || "2026-12-26T09:00:00+05:45",
    endDate: homePage?.endDate || "2026-12-27T17:30:00+05:45",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: venue?.name || "Sushma Godawari College",
      address: {
        "@type": "PostalAddress",
        addressLocality: venue?.city || "Itahari",
        addressCountry: "NP",
        streetAddress: venue?.address || "Itahari-6, Sunsari",
      },
    },
    organizer: {
      "@type": "Organization",
      name: homePage?.collegeName || "Sushma Godawari College",
      url: homePage?.collegeUrl || "https://www.facebook.com/sushmagodawari",
    },
    image: "https://hack.godawari.edu.np/logo-godawari-hacks.png",
    url: "https://hack.godawari.edu.np",
  };

  return (
    <GridPageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {isCompleted ? (
        <CompletedHome homePage={homePage} photos={eventPhotos.slice(0, 14)} />
      ) : (
        <UpcomingHome
          homePage={homePage}
          isRegistrationOpen={isRegistrationOpen}
          background={{
            src: heroBgSrc,
            width: heroBgWidth,
            height: heroBgHeight,
            alt: heroBg?.alt,
          }}
        />
      )}
    </GridPageLayout>
  );
}

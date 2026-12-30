import type { Metadata } from "next";
import { GridPageLayout } from "../components/GridPageLayout";
import { GridSection } from "../components/ui/grid-section";
import { PageHero } from "../components/ui/page-hero";
import {
  ArchiveGallery,
  type ArchivePhoto,
} from "../components/ArchiveGallery";
import { sanityFetch } from "@/sanity/lib/fetch";
import { ARCHIVE_PHOTOS_QUERY } from "@/sanity/lib/queries";
import type { ImageGallery, WithContext } from "schema-dts";

const EDITIONS = [
  { season: "2027", title: "Godawari Hacks 2.0", date: "December 2026" },
  { season: "2026", title: "The first edition", date: "January 2026" },
];
const SITE_URL = "https://hack.godawari.edu.np";

export const metadata: Metadata = {
  title: "Archive",
  alternates: { canonical: "/archive" },
  description:
    "Photos from Godawari Hacks — the teams, the judging, the ceremony and everything in between.",
};

export default async function ArchivePage() {
  const editions = (
    await Promise.all(
      EDITIONS.map(async (edition) => ({
        ...edition,
        photos: await sanityFetch<ArchivePhoto[]>({
          query: ARCHIVE_PHOTOS_QUERY,
          params: { season: edition.season },
          tags: ["archivePhoto"],
        }),
      })),
    )
  ).filter((edition) => edition.photos.length > 0);
  const photos = editions.flatMap((edition) => edition.photos);

  const jsonLd: WithContext<ImageGallery> = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Godawari Hacks Photo Archive",
    description: 
      "Photo archive from Godawari Hacks at Sushma Godawari College, Itahari, Nepal.",
    url: `${SITE_URL}/archive`,
    image: photos
      .filter((photo) => photo.image?.asset?.url)
      .map((photo) => ({
        "@type": "ImageObject" as const,
        contentUrl: photo.image!.asset!.url,
        caption: photo.caption || photo.alt,
        description: photo.alt,
      })),
  };

  return (
    <GridPageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title="Archive"
        description={
          <p>
            Photos from every Godawari Hacks: the teams, the stage, the
            ceremonies and everything in between.
          </p>
        }
      >
        {photos.length > 0 && (
          <p className="mt-4 font-mono text-xs tabular-nums text-neutral-600">
            {photos.length} photos · {editions.length} editions
          </p>
        )}
      </PageHero>

      {editions.length === 0 && (
        <GridSection innerClassName="bg-neutral-50">
          <p className="px-5 py-24 text-center text-lg text-neutral-600">
            No photos yet. Check back soon!
          </p>
        </GridSection>
      )}
      {editions.map((edition) => (
        <GridSection key={edition.season} id={`season-${edition.season}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-8">
            <h2 className="font-display text-2xl font-medium text-neutral-900 sm:text-3xl">
              {edition.title}
            </h2>
            <p className="font-mono text-xs tabular-nums text-neutral-600">
              {edition.photos.length} photos · {edition.date}
            </p>
          </div>
          <div className="border-t border-grid-border bg-neutral-50 p-2 md:p-4">
            <ArchiveGallery photos={edition.photos} />
          </div>
        </GridSection>
      ))}
    </GridPageLayout>
  );
}

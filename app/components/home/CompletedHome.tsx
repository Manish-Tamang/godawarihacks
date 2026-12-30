import { Hero } from "../Hero";
import { PhotoGrid, type ShowcasePhoto } from "../PhotoGrid";
import { Stats } from "../Stats";
import { ThankYou } from "../ThankYou";
import { HackathonDiaries } from "../HackathonDiaries";
import { PrizePool } from "../PrizePool";
import { Sponsors } from "../Sponsors";
import { About } from "../About";
import { CollegeAbout } from "../CollegeAbout";
import { Team } from "../Team";
import { InstagramFeed } from "../InstagramFeed";
import { CallToAction } from "../CallToAction";
import { MadeBy } from "../MadeBy";
import type { ArchivePhoto } from "../ArchiveGallery";
import { Button } from "../ui/button";
import { GridSection } from "../ui/grid-section";
import type { HomePageData } from "./types";

const INSTAGRAM_URL = "https://www.instagram.com/godawarihacks/";

const SMALL = {
  className: "col-span-1 row-span-1",
  sizes: "(max-width: 940px) 33vw, 310px",
};

const PHOTOS: ShowcasePhoto[] = [
  {
    src: "/2-0/hall.jpg",
    alt: "Participants filling the hall behind the trophy table at Godawari Hacks 2.0",
    caption: "2.0 The hall",
    className: "col-span-2 row-span-2",
    sizes: "(max-width: 940px) 66vw, 620px",
  },
  {
    src: "/2-0/building.jpg",
    alt: "Two teammates working together on a laptop",
    caption: "2.0 Building",
    ...SMALL,
  },
  {
    src: "/2-0/stage-games.jpg",
    alt: "Participants playing a game on stage in front of the event banner",
    caption: "2.0 Stage games",
    ...SMALL,
  },
  {
    src: "/2-0/gifts.jpg",
    alt: "Participant receiving a red backpack on stage",
    caption: "2.0 Gifts",
    ...SMALL,
  },
  {
    src: "/2-0/giveaway.jpg",
    alt: "Organiser holding up a gift in front of the crowd",
    caption: "2.0 Giveaway",
    ...SMALL,
  },
  {
    src: "/2-0/open-mic.jpg",
    alt: "Participant speaking into a microphone in the middle of the audience",
    caption: "2.0 On the mic",
    ...SMALL,
  },
];

const STATS = [
  { _key: "teams", number: "40+", label: "Teams Registered" },
  { _key: "hours", number: "24", label: "Hours of Grind" },
  { _key: "days", number: "02", label: "Days Together" },
];

export function CompletedHome({
  homePage,
  photos,
}: {
  homePage: HomePageData;
  photos: ArchivePhoto[];
}) {
  return (
    <>
      <Hero
        title="Godawari <Hacks/> 2.0"
        tagline={homePage?.tagline}
        subtitle={homePage?.subtitle}
        collegeName={homePage?.collegeName}
        collegeUrl={homePage?.collegeUrl}
        background={{ src: "/2-0/hero.jpg", width: 2300, height: 1294 }}
        actions={
          <>
            <Button href="/archive">See the Photos</Button>
            <Button href="#sponsors" variant="secondary">
              Our Sponsors
            </Button>
          </>
        }
      />
      <PhotoGrid photos={PHOTOS} />
      <Stats stats={STATS} />
      <ThankYou />
      <HackathonDiaries
        gallery={{
          title: "Moments from 2.0",
          description:
            "The crowd, the stage games, the giveaways, and the people who made it fun.",
          photos: photos.map((photo) => ({
            _key: photo._id,
            alt: photo.alt,
            asset: photo.image?.asset,
          })),
        }}
        action={
          <Button href="/archive" variant="secondary">
            View All Photos
          </Button>
        }
      />
      <Sponsors sponsors={homePage?.sponsors} />
      <PrizePool
        title="What teams competed for"
        description="Prizes worth over NRs. 1,00,000, plus gift hampers and goodies for participants."
        prizes={homePage?.prizePool?.prizes}
      />
      <About
        title={homePage?.about?.title}
        description={homePage?.about?.description}
        values={homePage?.about?.values}
        expectations={homePage?.about?.expectations}
      />
      <CollegeAbout
        videoUrl={homePage?.collegeVideo?.url}
        posterUrl={homePage?.collegeVideo?.poster}
      />
      <GridSection id="team" innerClassName="pt-20">
        <Team
          title="The team behind 2.0"
          description="The students who built Godawari Hacks 2.0, from planning and partnerships to logistics and tech."
          members={homePage?.team}
        />
      </GridSection>
      <InstagramFeed />
      <CallToAction
        title="See you at the next one"
        description="Follow us on Instagram to hear first when the next edition is announced."
        actions={
          <>
            <Button
              href={INSTAGRAM_URL}
              variant="inverted"
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow on Instagram
            </Button>
            <Button href="/contact" variant="glass">
              Contact Us
            </Button>
          </>
        }
      />
      <MadeBy />
    </>
  );
}

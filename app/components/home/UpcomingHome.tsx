import { Hero } from "../Hero";
import { PhotoGrid } from "../PhotoGrid";
import { Stats } from "../Stats";
import { RegisterSection } from "../RegisterSection";
import { Commitment } from "../Commitment";
import { PrizePool } from "../PrizePool";
import { Venue } from "../Venue";
import { About } from "../About";
import { CollegeAbout } from "../CollegeAbout";
import { HackathonDiaries } from "../HackathonDiaries";
import { Schedule } from "../Schedule";
import { Sponsors } from "../Sponsors";
import { Faq } from "../Faq";
import { Team } from "../Team";
import { InstagramFeed } from "../InstagramFeed";
import { CallToAction } from "../CallToAction";
import { MadeBy } from "../MadeBy";
import { GridSection } from "../ui/grid-section";
import type { HeroBackground, HomePageData } from "./types";

export function UpcomingHome({
  homePage,
  background,
  isRegistrationOpen,
}: {
  homePage: HomePageData;
  background: HeroBackground;
  isRegistrationOpen: boolean;
}) {
  return (
    <>
      <Hero
        title={homePage?.title}
        tagline={homePage?.tagline}
        subtitle={homePage?.subtitle}
        collegeName={homePage?.collegeName}
        collegeUrl={homePage?.collegeUrl}
        isRegistrationOpen={isRegistrationOpen}
        background={background}
      />
      <PhotoGrid />
      <Stats stats={homePage?.stats} />
      <RegisterSection
        isRegistrationOpen={isRegistrationOpen}
        startDate={homePage?.startDate || "2026-12-26T09:00:00+05:45"}
      />
      <Commitment
        title={homePage?.commitment?.title}
        description={homePage?.commitment?.description}
        partners={homePage?.commitment?.partners}
      />
      <PrizePool
        title={homePage?.prizePool?.title}
        description={homePage?.prizePool?.description}
        prizes={homePage?.prizePool?.prizes}
      />
      <Venue venue={homePage?.venue} />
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
      <HackathonDiaries gallery={homePage?.photoGallery} />
      <Schedule events={homePage?.schedule} />
      <Sponsors sponsors={homePage?.sponsors} />
      <GridSection id="team" innerClassName="pt-20">
        <Team
          title="Meet the team"
          description="The students building Godawari Hacks 2.0, from planning and partnerships to logistics and tech, working to make this edition our biggest one yet."
          members={homePage?.team}
        />
      </GridSection>
      <InstagramFeed />
      <Faq />
      <CallToAction isRegistrationOpen={isRegistrationOpen} />
      <MadeBy />
    </>
  );
}

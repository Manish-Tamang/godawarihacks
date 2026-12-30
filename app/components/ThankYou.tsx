import { Button } from "./ui/button";
import { GridSection } from "./ui/grid-section";
import { SectionHeading } from "./ui/section-heading";

export function ThankYou() {
  return (
    <GridSection innerClassName="px-4 py-20">
      <SectionHeading
        align="center"
        title="Thank you for building with us"
        description={
          <p>
            To every team that showed up, every volunteer who stayed up, and
            every sponsor who backed us: Godawari Hacks 2.0 happened because of
            you.
          </p>
        }
      >
        <Button href="/archive">Relive the Event</Button>
        <Button href="#team" variant="secondary">
          Meet the Team
        </Button>
      </SectionHeading>
    </GridSection>
  );
}

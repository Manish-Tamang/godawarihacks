import { GridSection } from "./ui/grid-section";
import { SectionHeading } from "./ui/section-heading";
import { Button } from "./ui/button";
import { DaysUntil } from "./DaysUntil";

export function RegisterSection({
  isRegistrationOpen,
  startDate,
}: {
  isRegistrationOpen: boolean;
  startDate: string;
}) {
  return (
    <GridSection innerClassName="px-4 py-20">
      <SectionHeading
        align="center"
        title={
          isRegistrationOpen
            ? "Registration is Open!"
            : "Registration Closed!"
        }
        description={
          <>
            <span
              className="my-6 block text-7xl md:text-8xl"
              aria-hidden="true"
            >
              🎉
            </span>
            <span className="font-medium text-neutral-600">
              {isRegistrationOpen
                ? "Register your team for Godawari Hacks 2.0"
                : "Registration for Godawari Hacks 2.0 is now closed"}
            </span>
            <DaysUntil date={startDate} />
          </>
        }
      >
        <Button
          href="/register"
          disabled={!isRegistrationOpen}
        >
          {isRegistrationOpen ? "Register Team" : "Registration Closed"}
        </Button>
        <Button href="/rules" variant="secondary">
          View Rules
        </Button>
      </SectionHeading>
    </GridSection>
  );
}

import { GridPageLayout } from "../components/GridPageLayout";
import { GridSection } from "../components/ui/grid-section";
import { PageHero } from "../components/ui/page-hero";
import { Button } from "../components/ui/button";
import { OrganizerContacts } from "../components/OrganizerContacts";
import { REGISTRATION_OPEN } from "../data/registration";
import RegisterForm from "./RegisterForm";

export default function RegisterPage() {
  if (REGISTRATION_OPEN) return <RegisterForm />;

  return (
    <GridPageLayout>
      <PageHero
        align="center"
        title="Registration Closed"
        description={
          <p>
            Registration for Godawari Hacks 2.0 is closed and we are no longer
            accepting new teams. Already registered? Call the organisers if you
            have any questions.
          </p>
        }
      >
        <div className="flex justify-center gap-3">
          <Button href="/">Back to Home</Button>
          <Button href="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </PageHero>
      <GridSection innerClassName="px-5 py-16">
        <OrganizerContacts className="mx-auto max-w-sm" />
      </GridSection>
    </GridPageLayout>
  );
}

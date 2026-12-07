import type { ReactNode } from "react";
import { GridSection } from "./ui/grid-section";
import { SplitHeading } from "./ui/split-heading";
import { ChevronRightIcon } from "./icons/ui-icons";

const CONTACT_EMAIL = "hack@godawari.edu.np";

const FAQS: { question: string; answer: ReactNode }[] = [
  {
    question: "Is the hackathon free to attend?",
    answer:
      "NO! Godawari Hacks is not free to attend. There is a nominal registration fee of NRs. 2500 per Team to cover event costs and provide meals and swag.",
  },
  {
    question: "Do I need to be an experienced developer?",
    answer:
      "Not at all! We welcome developers of all skill levels. Whether you're a beginner or an expert, you'll find value in participating.",
  },
  {
    question: "Who can take part?",
    answer:
      "Godawari Hacks 2.0 is open to +2 students, and to students who passed +2 last year and are now in the first semester of a bachelor's degree.",
  },
  {
    question: "Do all team members need to be from the same college?",
    answer:
      "No. Team members do not need to be from the same school or college. Students from different institutions can form a team together.",
  },
  {
    question: "Can I participate as an individual?",
    answer:
      "While we encourage team participation, individual participants are welcome. You can also form teams at the event during the team formation session.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring your laptop, charger, and enthusiasm! We'll provide food, drinks, and a great environment for coding.",
  },
  {
    question: "What about food and accommodation?",
    answer: (
      <>
        Food, snacks, and sleeping management is on us! We&apos;ll provide
        delicious meals, refreshments, and a comfortable space for rest
        throughout the hackathon. Both{" "}
        <span className="underline decoration-neutral-400 decoration-wavy">
          vegetarian
        </span>{" "}
        and{" "}
        <span className="underline decoration-neutral-400 decoration-wavy">
          non-vegetarian
        </span>{" "}
        options will be available for all participants, so don&apos;t worry
        about your dietary preferences. Just focus on building your amazing
        projects!
      </>
    ),
  },
  {
    question: "Have more questions?",
    answer: (
      <>
        Feel free to ask any inquiry! Contact us at{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
        >
          {CONTACT_EMAIL}
        </a>
        . We&apos;re here to help!
      </>
    ),
  },
];

export function Faq() {
  return (
    <GridSection id="faq" innerClassName="px-5 py-16">
      <SplitHeading title="Frequently Asked Questions">
        <div className="divide-y divide-grid-border border-y border-grid-border text-base">
          {FAQS.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium text-neutral-900 [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronRightIcon className="size-4 shrink-0 text-neutral-500 transition-transform group-open:rotate-90" />
              </summary>
              <div className="-mt-1 pb-5 text-neutral-600">{answer}</div>
            </details>
          ))}
        </div>
      </SplitHeading>
    </GridSection>
  );
}

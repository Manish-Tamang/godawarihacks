import type { DetailedHTMLProps, HTMLAttributes } from "react";
import Script from "next/script";
import { GridSection } from "./ui/grid-section";
import { SectionHeading } from "./ui/section-heading";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "instagram-feed": DetailedHTMLProps<
        HTMLAttributes<HTMLElement>,
        HTMLElement
      > & { feed: string; "api-base": string };
    }
  }
}

export function InstagramFeed() {
  return (
    <GridSection id="instagram" innerClassName="pt-10 sm:pt-20">
      <SectionHeading
        className="px-4 sm:px-10"
        title="Follow us on Instagram"
        description={
          <p>
            Photos, announcements, and updates from the hackathon as they
            happen.
          </p>
        }
      />
      <div className="mt-10 min-h-[280px] border-t border-grid-border bg-neutral-50 px-4 py-8 sm:mt-16 sm:px-10">
        <instagram-feed
          feed="d3f048c3423d46af"
          api-base="https://api.manishtamang.com"
        />
        <Script
          src="https://alfsight-widget.manishtamang.com/instagram.iife.js"
          strategy="afterInteractive"
        />
      </div>
    </GridSection>
  );
}

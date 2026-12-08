import type { Metadata } from "next";
import { GridPageLayout } from "./components/GridPageLayout";
import { Button } from "./components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist on Godawari Hacks.",
};

export default function NotFound() {
  return (
    <GridPageLayout>
      <section className="grid-section relative border-b border-grid-border px-4">
        <div className="mx-auto flex min-h-[60vh] max-w-grid-width flex-col items-center justify-center border-x border-grid-border px-5 py-24 text-center">
          <p className="font-mono text-sm text-neutral-500">404</p>
          <h1 className="mt-3 font-display text-3xl font-medium text-neutral-900 sm:text-4xl">
            Page not found
          </h1>
          <p className="mt-3 max-w-sm text-pretty text-neutral-600">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/">Back to home</Button>
            <Button href="/contact" variant="secondary">
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </GridPageLayout>
  );
}

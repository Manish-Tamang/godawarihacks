import type { Metadata } from "next";
import { REGISTRATION_OPEN } from "../data/registration";

export const metadata: Metadata = {
  title: "Register",
  alternates: { canonical: "/register" },
  description: REGISTRATION_OPEN
    ? "Register your team of up to 4 members for Godawari Hacks 2.0. Join us for an epic 24-hour coding marathon!"
    : "Registration for Godawari Hacks 2.0 is closed.",
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}



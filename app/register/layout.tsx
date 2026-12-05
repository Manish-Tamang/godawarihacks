import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register",
  alternates: { canonical: "/register" },
  description: "Register your team of up to 4 members for Godawari Hacks 2.0. Join us for an epic 24-hour coding marathon!",
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}



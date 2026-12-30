import type { Metadata } from "next";
import HeavenlyBraidsConcept from "./HeavenlyBraidsConcept";

export const metadata: Metadata = {
  title: "HeavenlyBraids | Website Concept",
  description:
    "A bespoke website and booking-flow concept for HeavenlyBraids, presented by Lameck Orengo.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <HeavenlyBraidsConcept />;
}

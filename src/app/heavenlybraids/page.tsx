import type { Metadata } from "next";
import HeavenlyBraidsConcept from "@/app/concepts/heavenlybraids/HeavenlyBraidsConcept";

export const metadata: Metadata = {
  title: { absolute: "HeavenlyBraids | Braiding & Protective Styles" },
  description:
    "Explore braiding styles and arrange an appointment with HeavenlyBraids.",
  alternates: { canonical: "/heavenlybraids" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "HeavenlyBraids",
    title: "HeavenlyBraids | Braiding & Protective Styles",
    description:
      "Explore braiding styles and arrange an appointment with HeavenlyBraids.",
    images: [],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <HeavenlyBraidsConcept />;
}

import type { Metadata } from "next";
import HeavenlyBraids from "./HeavenlyBraids";

export const metadata: Metadata = {
  title: { absolute: "HeavenlyBraids | Braiding & Protective Styles" },
  description: "Discover braiding styles and arrange your next appointment with HeavenlyBraids in South London.",
  alternates: { canonical: "/heavenlybraids" },
  icons: { icon: "/heavenlybraids-icon.svg" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "HeavenlyBraids",
    title: "HeavenlyBraids | Braiding & Protective Styles",
    description: "Discover braiding styles and arrange your next appointment with HeavenlyBraids in South London.",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "HeavenlyBraids | Braiding & Protective Styles",
    description: "Discover braiding styles and arrange your next appointment with HeavenlyBraids in South London.",
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <HeavenlyBraids />;
}

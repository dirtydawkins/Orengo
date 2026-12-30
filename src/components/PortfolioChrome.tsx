"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Shared";

export default function PortfolioChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHeavenlyBraids = pathname === "/heavenlybraids" || pathname.startsWith("/heavenlybraids/");
  if (isHeavenlyBraids) return <>{children}</>;
  return <><Header />{children}<Footer /></>;
}

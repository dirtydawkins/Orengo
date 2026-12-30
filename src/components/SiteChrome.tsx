"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Shared";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHeavenlyBraids = pathname === "/heavenlybraids" || pathname.startsWith("/heavenlybraids/");
  if (isHeavenlyBraids) return <>{children}</>;
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

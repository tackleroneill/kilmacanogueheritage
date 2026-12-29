import type { ReactNode } from "react";

import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

type SiteLayoutProps = {
  children: ReactNode;
};

export default function SiteLayout({
  children,
}: SiteLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E8] text-[#2E3944]">

      {/* SITE HEADER */}
      <SiteHeader />

      {/* PAGE CONTENT */}
      <main className="flex-1">
        {children}
      </main>

      {/* SITE FOOTER */}
      <SiteFooter />

    </div>
  );
}
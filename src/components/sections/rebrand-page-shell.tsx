import type { ReactNode } from "react";
import { RebrandFooter } from "@/components/sections/rebrand-footer";
import { RebrandNavbar } from "@/components/sections/rebrand-navbar";

type ActivePage = "home" | "plataforma" | "sobre-nosotros";

export function RebrandPageShell({
  activePage,
  children,
}: {
  activePage: ActivePage;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-fn-light text-fn-navy">
      <RebrandNavbar activePage={activePage} />
      <main>{children}</main>
      <RebrandFooter />
    </div>
  );
}

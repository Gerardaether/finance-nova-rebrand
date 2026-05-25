import Link from "next/link";
import { cn } from "@/lib/utils";
import { RebrandButton } from "@/components/sections/rebrand-button";

type ActivePage = "home" | "plataforma" | "sobre-nosotros";

const links = [
  { href: "/plataforma", label: "Plataforma", key: "plataforma" },
  {
    href: "/sobre-nosotros",
    label: "Sobre nosotros",
    key: "sobre-nosotros",
  },
] as const;

export function RebrandNavbar({ activePage }: { activePage: ActivePage }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[rgba(10,20,40,0.92)] backdrop-blur-[16px]">
      <nav
        aria-label="Principal"
        className="mx-auto flex w-full max-w-[1240px] flex-col gap-4 px-6 py-[18px] lg:flex-row lg:items-center lg:justify-between lg:px-8"
      >
        <Link
          className="text-[22px] font-bold tracking-[-0.5px] text-white"
          href="/"
        >
          Finance<span className="text-fn-gold">nova</span>
        </Link>

        <div className="flex flex-wrap items-center gap-6 lg:gap-9">
          {links.map((link) => (
            <Link
              key={link.href}
              className={cn(
                "text-sm font-medium text-light-dim transition-colors hover:text-fn-gold",
                activePage === link.key && "text-fn-gold"
              )}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <RebrandButton className="px-[22px] py-2.5" href="/#contacto">
          Solicitar reunión
        </RebrandButton>
      </nav>
    </header>
  );
}

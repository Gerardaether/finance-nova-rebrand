import Link from "next/link";

const productLinks = [
  { href: "/plataforma", label: "Plataforma" },
  { href: "/plataforma#modulos", label: "Módulos" },
  { href: "/plataforma#agentnova-flow", label: "Agentnova" },
  { href: "/#roi", label: "ROI sectorial" },
];

const companyLinks = [
  { href: "/sobre-nosotros", label: "Sobre nosotros" },
  { href: "/sobre-nosotros#vision", label: "Visión" },
  { href: "/#contacto", label: "Contacto" },
];

const trustLinks = [
  { href: "/plataforma#seguridad", label: "Seguridad" },
  { href: "/plataforma#seguridad", label: "MiFID II · DORA · GDPR" },
  { href: "/aviso-legal", label: "Aviso legal" },
];

export function RebrandFooter() {
  return (
    <footer className="bg-fn-dark py-16 text-white">
      <div className="mx-auto w-full max-w-[1240px] px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/8 pb-10 lg:grid-cols-4">
          <div>
            <Link
              className="inline-block text-[22px] font-bold tracking-[-0.5px] text-white"
              href="/"
            >
              Finance<span className="text-fn-gold">nova</span>
            </Link>
            <p className="mt-4 max-w-[280px] text-sm leading-7 text-light-dim">
              Capa de IA agéntica para la gestión patrimonial de la banca
              europea. SaaS híbrido privado dentro del perímetro de la entidad.
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="text-sm font-semibold text-white">Producto</h5>
            {productLinks.map((link) => (
              <Link
                key={link.href}
                className="block text-sm text-light-dim transition-colors hover:text-white"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="space-y-3">
            <h5 className="text-sm font-semibold text-white">Empresa</h5>
            {companyLinks.map((link) => (
              <Link
                key={link.href}
                className="block text-sm text-light-dim transition-colors hover:text-white"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
            <a
              className="block text-sm text-light-dim transition-colors hover:text-white"
              href="mailto:info@financenova.ai"
            >
              info@financenova.ai
            </a>
          </div>

          <div className="space-y-3">
            <h5 className="text-sm font-semibold text-white">Confianza</h5>
            {trustLinks.map((link) => (
              <Link
                key={link.href}
                className="block text-sm text-light-dim transition-colors hover:text-white"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-sm text-light-dim lg:flex-row lg:items-center lg:justify-between">
          <div>© 2026 Financenova · Todos los derechos reservados</div>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacidad">Privacidad</Link>
            <Link href="/politica-cookies">Cookies</Link>
            <Link href="/terminos">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

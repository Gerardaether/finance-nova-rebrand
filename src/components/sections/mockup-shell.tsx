import Link from "next/link";
import type { ReactNode } from "react";

type ActivePage = "home" | "plataforma" | "sobre-nosotros";

export function MockupNav({ activePage }: { activePage: ActivePage }) {
  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <Link href="/" className="logo">
          Finance<span>nova</span>
        </Link>
        <div className="nav-links">
          <Link
            href="/plataforma"
            className={activePage === "plataforma" ? "active" : undefined}
          >
            Plataforma
          </Link>
          <Link
            href="/sobre-nosotros"
            className={activePage === "sobre-nosotros" ? "active" : undefined}
          >
            Sobre nosotros
          </Link>
        </div>
        <Link href="/#contacto" className="nav-cta">
          Solicitar reunión
        </Link>
      </div>
    </nav>
  );
}

export function MockupCta() {
  return (
    <section className="cta-section" id="contacto">
      <div className="container">
        <h2>Hablemos de cómo se vería Financenova dentro de su entidad.</h2>
        <p>
          Una primera conversación de 30 minutos con nuestro equipo es
          suficiente para entender el encaje y discutir un POC remunerado
          adaptado a su realidad.
        </p>
        <a href="mailto:info@financenova.ai" className="btn-primary">
          Solicitar reunión con el equipo
        </a>
        <div className="cta-microcopy">
          Atendemos personalmente cada solicitud. La primera conversación es
          con el equipo fundador.
        </div>
      </div>
    </section>
  );
}

export function MockupFooter() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo" style={{ display: "inline-block", marginBottom: "16px" }}>
              Finance<span>nova</span>
            </Link>
            <p className="footer-desc">
              Capa de IA agéntica para la gestión patrimonial de la banca
              europea. SaaS híbrido privado dentro del perímetro de la entidad.
            </p>
          </div>
          <div>
            <h5>Producto</h5>
            <Link href="/plataforma">Plataforma</Link>
            <Link href="/plataforma#modulos">Módulos</Link>
            <Link href="/plataforma#agentnova-flow">Agentnova</Link>
            <Link href="/#roi">ROI sectorial</Link>
          </div>
          <div>
            <h5>Empresa</h5>
            <Link href="/sobre-nosotros">Sobre nosotros</Link>
            <Link href="/sobre-nosotros#vision">Visión</Link>
            <Link href="/#contacto">Contacto</Link>
            <a href="mailto:info@financenova.ai">info@financenova.ai</a>
          </div>
          <div>
            <h5>Confianza</h5>
            <Link href="/plataforma#seguridad">Seguridad</Link>
            <Link href="/plataforma#seguridad">MiFID II · DORA · GDPR</Link>
            <Link href="/aviso-legal">Aviso legal</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2026 Financenova · Todos los derechos reservados</div>
          <div>
            <Link href="/privacidad">Privacidad</Link> ·{" "}
            <Link href="/politica-cookies">Cookies</Link> ·{" "}
            <Link href="/terminos">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function MockupPage({
  activePage,
  children,
}: {
  activePage: ActivePage;
  children: ReactNode;
}) {
  return (
    <div className="fn-mockup-page">
      <MockupNav activePage={activePage} />
      {children}
      <MockupFooter />
    </div>
  );
}

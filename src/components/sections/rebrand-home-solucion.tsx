import Link from "next/link";

const capabilities = [
  {
    title: "Vista 360 del cliente",
    body: "Posiciones, productos, documentación, histórico de interacciones y mandato. Toda la información del cliente unificada en una vista accionable para el asesor.",
  },
  {
    title: "Agentnova, el sistema de agentes IA",
    body: "Agentes especializados que vigilan carteras y mercados, generan briefs antes de cada reunión, priorizan oportunidades comerciales y producen reporting narrativo.",
  },
  {
    title: "Reporting narrativo automatizado",
    body: "Informes generados al instante, en lenguaje institucional, explicables paso a paso, listos para presentar al cliente o pasar a comité.",
  },
  {
    title: "Compliance nativo",
    body: "MiFID II, DORA y GDPR integrados desde el diseño. Cada recomendación, interacción y decisión queda registrada con evidencia auditable.",
  },
] as const;

export function RebrandHomeSolucion() {
  return (
    <section className="bg-fn-light-2 px-6 py-[100px] lg:px-8" id="solucion">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          La solución
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          Una capa única, entre su core bancario y sus asesores.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          Financenova se conecta a sus sistemas en modo solo lectura, unifica
          la información del cliente y entrega al asesor un entorno de trabajo
          con un sistema de agentes IA dentro. Sin reemplazar nada, sin tocar
          el core, dentro del perímetro de la entidad.
        </p>

        <div className="mt-16 grid gap-8 lg:grid-cols-[420px_minmax(0,1fr)]">
          <div className="rounded-[10px] border border-fn-light-3 bg-white p-7 shadow-[0_4px_16px_rgba(15,27,46,0.06)]">
            <div className="rounded-[10px] border border-fn-light-3 bg-fn-light px-5 py-6">
              <div className="text-base font-semibold text-fn-navy">
                Asesor y cliente
              </div>
              <div className="mt-2 text-sm leading-6 text-text-mid">
                Vista 360, brief automatizado, propuestas, reporting
              </div>
            </div>
            <div className="py-3 text-center text-sm text-fn-gold">↓ ↑</div>
            <div className="rounded-[10px] border border-fn-gold bg-fn-gold-bg px-5 py-6">
              <div className="text-base font-semibold text-fn-navy">
                Capa Financenova
              </div>
              <div className="mt-2 text-sm leading-6 text-text-mid">
                Unificación de datos + Agentnova + Compliance nativo
              </div>
            </div>
            <div className="py-3 text-center text-sm text-fn-gold">↓ ↑</div>
            <div className="rounded-[10px] border border-fn-light-3 bg-fn-light px-5 py-6">
              <div className="text-base font-semibold text-fn-navy">
                Core bancario y sistemas existentes
              </div>
              <div className="mt-2 text-sm leading-6 text-text-mid">
                Sin alteración. Integración read only.
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            {capabilities.map((item) => (
              <article
                key={item.title}
                className="rounded-[10px] border border-fn-light-3 bg-white px-6 py-6 shadow-[0_1px_2px_rgba(15,27,46,0.04)]"
              >
                <h3 className="text-xl font-semibold text-fn-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-text-mid">
                  {item.body}
                </p>
              </article>
            ))}

            <Link
              className="text-[15px] font-semibold text-fn-gold-dark transition-colors hover:text-fn-gold"
              href="/plataforma"
            >
              Ver cómo se integra y se despliega →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

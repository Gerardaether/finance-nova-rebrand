const modules = [
  {
    tag: "Core",
    title: "El sistema nervioso del asesor",
    body: "Unifica la información del cliente desde las fuentes existentes y entrega al asesor un entorno operativo único.",
    featured: false,
    features: [
      "Vista 360 del cliente unificada",
      "Integración read only vía REST + OAuth 2.0",
      "Reporting narrativo automatizado",
      "Centro del asesor y priorización diaria",
      "Trazabilidad completa de cada interacción",
    ],
  },
  {
    tag: "Agentnova",
    title: "El asesor más rápido tiene IA detrás",
    body: "El sistema de agentes especializados que vive dentro de Financenova. Vigila carteras 24 horas, prepara briefs y prioriza el día.",
    featured: true,
    features: [
      "Agentes especializados por tarea (brief, alertas, oportunidades)",
      "Cero alucinación, cada dato con fuente",
      "Razonamiento explicable y auditable",
      "Vigilancia continua de carteras y mercado",
      "Razonamiento transversal a las políticas internas",
    ],
  },
  {
    tag: "ESG",
    title: "Sostenibilidad sin fricción",
    body: "Módulo dedicado a integrar criterios ESG en la operativa diaria del asesor patrimonial, alineado con SFDR y MiFID II.",
    featured: false,
    features: [
      "Scoring ESG por posición y cartera",
      "Cumplimiento SFDR y MiFID II Sustainability",
      "Recolección de preferencias de sostenibilidad",
      "Reporting ESG generable a un clic",
      "Cruce de mandato del cliente con universo ESG",
    ],
  },
] as const;

export function RebrandPlataformaModulos() {
  return (
    <section className="bg-fn-light-2 px-6 py-[100px] lg:px-8" id="modulos">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          Componentes
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          Tres módulos. Una sola capa.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          Financenova se despliega como una plataforma modular. La entidad
          activa lo que necesita y escala el resto progresivamente. Agentnova
          vive transversalmente dentro de los tres.
        </p>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {modules.map((module) => (
            <article
              key={module.title}
              className={`rounded-[12px] border px-6 py-6 shadow-[0_4px_16px_rgba(15,27,46,0.06)] ${
                module.featured
                  ? "border-fn-gold bg-white"
                  : "border-fn-light-3 bg-white"
              }`}
            >
              <div className="inline-flex rounded-full bg-fn-gold-bg px-3 py-1 text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
                {module.tag}
              </div>
              <h3 className="mt-5 text-[26px] font-semibold leading-[1.2] text-fn-navy">
                {module.title}
              </h3>
              <p className="mt-4 text-[15px] leading-7 text-text-mid">
                {module.body}
              </p>
              <ul className="mt-5 space-y-3 text-[15px] leading-7 text-text-mid">
                {module.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fn-gold" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    step: "PASO 1",
    title: "Detecta",
    body: "El BCE publica decisión de tipos a las 06:45. Agentnova identifica las 84 carteras de la entidad con exposición significativa a renta fija europea.",
    time: "06:46",
    active: false,
  },
  {
    step: "PASO 2",
    title: "Razona",
    body: "Analiza el impacto cliente por cliente. Cruza con perfiles MiFID, restricciones individuales, mandatos y conversaciones previas registradas en CRM.",
    time: "06:51",
    active: false,
  },
  {
    step: "PASO 3",
    title: "Prioriza",
    body: "Ordena clientes por urgencia y oportunidad. Para cada asesor de la red, genera el ranking del día y prepara briefs personalizados con fuentes citadas.",
    time: "06:58",
    active: true,
  },
  {
    step: "PASO 4",
    title: "Entrega",
    body: "A las 7:02, la asesora abre Financenova. Tiene su lista del día, sus briefs y sus alertas. Listo para actuar, no para preparar.",
    time: "07:02",
    active: false,
  },
] as const;

export function RebrandPlataformaAgentnovaFlow() {
  return (
    <section className="px-6 py-[100px] lg:px-8" id="agentnova-flow">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          El sistema en acción
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          A las 7:02, mientras el equipo duerme, Agentnova ya está trabajando.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          El sistema de agentes vigila carteras y mercados 24 horas. Cuando
          algo ocurre, prepara la respuesta antes de que el asesor se siente
          delante del ordenador.
        </p>

        <div className="mt-16 grid gap-6 lg:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.step}
              className={`rounded-[12px] border px-6 py-6 shadow-[0_4px_16px_rgba(15,27,46,0.06)] ${
                step.active
                  ? "border-fn-gold bg-fn-gold-bg"
                  : "border-fn-light-3 bg-white"
              }`}
            >
              <div className="text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
                {step.step}
              </div>
              <h3 className="mt-4 text-[24px] font-semibold text-fn-navy">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-text-mid">
                {step.body}
              </p>
              <div className="mt-5 text-sm font-semibold text-fn-gold-dark">
                {step.time}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

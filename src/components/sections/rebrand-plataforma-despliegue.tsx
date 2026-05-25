const phases = [
  {
    tag: "FASE 1",
    title: "POC en modo solo lectura",
    body: "Piloto acotado de 3 a 6 meses con un grupo inicial de 10 a 20 asesores. Conexión a sus fuentes sin tocar el core. Métricas medidas semana a semana.",
  },
  {
    tag: "FASE 2",
    title: "Despliegue",
    body: "Extensión a la red de asesoramiento patrimonial. Integración de módulos adicionales según roadmap pactado: ESG, reporting institucional, agentes especializados.",
  },
  {
    tag: "FASE 3",
    title: "Escalado e impacto medido",
    body: "Adopción completa con métricas reportadas a dirección. SLA bancario y account team dedicado.",
  },
] as const;

export function RebrandPlataformaDespliegue() {
  return (
    <section className="px-6 py-[100px] lg:px-8" id="despliegue">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          Modelo de despliegue
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          Sin reemplazar nada. Sin parar nada. Empezamos pequeño y escalamos.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          Nuestro modelo de incorporación está pensado para entidades
          financieras europeas reales: bajo riesgo operativo, validación
          temprana del valor y escalado por olas según resultados medidos.
        </p>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {phases.map((phase) => (
            <article
              key={phase.tag}
              className="rounded-[12px] border border-fn-light-3 bg-white px-6 py-6 shadow-[0_4px_16px_rgba(15,27,46,0.06)]"
            >
              <div className="inline-flex rounded-full bg-fn-gold-bg px-3 py-1 text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
                {phase.tag}
              </div>
              <h3 className="mt-5 text-[24px] font-semibold text-fn-navy">
                {phase.title}
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-text-mid">
                {phase.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

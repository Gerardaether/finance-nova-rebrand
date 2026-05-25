const cards = [
  {
    icon: "◇",
    title: "SaaS híbrido privado",
    body: "Despliegue en nube privada o VPC dedicada. Alta disponibilidad dentro de su perímetro.",
  },
  {
    icon: "◯",
    title: "Integración read only",
    body: "APIs REST con OAuth 2.0. Sin escritura sobre el core ni sistemas críticos.",
  },
  {
    icon: "◊",
    title: "Cifrado end to end",
    body: "Datos cifrados en reposo y en tránsito. Modelo de roles granular. Auditoría continua.",
  },
  {
    icon: "△",
    title: "Cumplimiento nativo",
    body: "MiFID II, DORA y GDPR integrados. ISO 27001 como marco. Trazabilidad de cada recomendación.",
  },
] as const;

export function RebrandPlataformaSeguridad() {
  return (
    <section className="bg-fn-light-2 px-6 py-[100px] lg:px-8" id="seguridad">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          Seguridad y cumplimiento
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          La soberanía del dato no se negocia. Por eso operamos dentro de su
          perímetro.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          Arquitectura, integración, encriptación y compliance pensados para
          una entidad financiera europea. Los datos sensibles nunca salen del
          entorno controlado por su institución.
        </p>

        <div className="mt-16 grid gap-6 lg:grid-cols-4">
          {cards.map((card) => (
            <article
              key={card.title}
              className="rounded-[12px] border border-fn-light-3 bg-white px-6 py-6 shadow-[0_4px_16px_rgba(15,27,46,0.06)]"
            >
              <div className="text-2xl text-fn-gold-dark">{card.icon}</div>
              <h3 className="mt-5 text-[24px] font-semibold text-fn-navy">
                {card.title}
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-text-mid">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

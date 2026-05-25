const cards = [
  {
    number: "01",
    title: "Datos fragmentados",
    body: "El asesor trabaja con múltiples sistemas desconectados. Core bancario, CRM, herramientas de carteras, documentación. La visión 360 grados requiere reentrada manual y agregación por hoja de cálculo.",
  },
  {
    number: "02",
    title: "Tiempo operativo desproporcionado",
    body: "Solo el 20% del tiempo del asesor se dedica a reuniones con cliente. El resto va a preparación, reporting, análisis y compliance. Cada hora operativa es una hora perdida para generar negocio.",
  },
  {
    number: "03",
    title: "Regulación que escala",
    body: "MiFID II exige trazabilidad de cada recomendación. DORA, aplicable desde 2025, eleva el listón en resiliencia operativa. GDPR mantiene la presión sobre la soberanía del dato. Los sistemas legacy no fueron diseñados para este combo.",
  },
] as const;

export function RebrandHomeProblema() {
  return (
    <section className="px-6 py-[100px] lg:px-8" id="problema">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          El desafío
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          La banca privada tiene los datos. Lo que no tiene es tiempo ni
          contexto cuando importa.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          La información existe, pero está fragmentada entre sistemas legacy,
          hojas de cálculo y silos por producto. El asesor llega a la reunión
          con menos contexto del que el cliente espera y dedica más tiempo a
          preparar que a asesorar.
        </p>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.number}
              className="rounded-[10px] border border-fn-light-3 bg-white px-7 py-9 shadow-[0_1px_2px_rgba(15,27,46,0.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(15,27,46,0.12)]"
            >
              <div className="text-sm font-semibold text-fn-gold-dark">
                {card.number}
              </div>
              <h3 className="mt-5 text-[22px] font-semibold text-fn-navy">
                {card.title}
              </h3>
              <p className="mt-4 text-[15px] leading-7 text-text-mid">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

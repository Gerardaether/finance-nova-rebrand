const levers = [
  {
    label: "PALANCA A",
    title: "Capacidad productiva recuperada",
    amount: "~14,5M€ / año",
    body: "7 horas semanales recuperadas por asesor mediante automatización de reporting, preparación de reuniones y análisis. Fuente: Morgan Stanley (10 a 15 horas, Reuters 2024) y McKinsey (20 a 30% de ahorro en tareas, 2026).",
  },
  {
    label: "PALANCA B",
    title: "Crecimiento de AUM por capacidad comercial activada",
    amount: "~20M€ / año recurrente",
    body: "5% neto de incremento de AUM derivado del 7 al 15% de capacidad adicional que McKinsey atribuye a la IA aplicada, asumiendo que la mitad se traduce en nuevo negocio neto. Sobre 40.000M€ de AUM al 1,0% de fee.",
  },
] as const;

export function RebrandHomeRoi() {
  return (
    <section
      className="fn-rebrand-roi bg-fn-dark px-6 py-[100px] text-white lg:px-8"
      id="roi"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold">
          Retorno medible y defendible
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] lg:text-[42px]">
          El impacto en una entidad con 1.000 asesores patrimoniales.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-light-dim">
          Cifra construida sobre fuentes públicas y asunciones conservadoras
          declaradas explícitamente. Validada para banca privada europea de
          tamaño medio y grande.
        </p>

        <div className="mt-16 rounded-[14px] border border-white/8 bg-[rgba(255,255,255,0.03)] px-6 py-8 text-center shadow-[0_16px_48px_rgba(0,0,0,0.24)] lg:px-10 lg:py-10">
          <div className="text-xs font-semibold uppercase tracking-[2px] text-fn-gold">
            ROI anual en régimen
          </div>
          <div className="mt-4 text-[40px] font-bold leading-none tracking-[-1.5px] lg:text-[68px]">
            Entre <span className="text-fn-gold">25</span> y{" "}
            <span className="text-fn-gold">35M€</span>
          </div>
          <p className="mx-auto mt-5 max-w-[760px] text-lg leading-[1.65] text-light-dim">
            Capacidad productiva recuperada más crecimiento de AUM por
            capacidad comercial activada.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {levers.map((lever) => (
            <article
              key={lever.label}
              className="rounded-[14px] border border-white/8 bg-[rgba(255,255,255,0.03)] px-6 py-7 shadow-[0_16px_48px_rgba(0,0,0,0.16)]"
            >
              <div className="text-xs font-semibold uppercase tracking-[2px] text-fn-gold">
                {lever.label}
              </div>
              <h3 className="mt-4 text-[28px] font-semibold leading-[1.2]">
                {lever.title}
              </h3>
              <div className="mt-5 text-[32px] font-bold text-fn-gold">
                {lever.amount}
              </div>
              <p className="mt-4 text-[15px] leading-7 text-light-dim">
                {lever.body}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm leading-7 text-light-dim">
          Cifras construidas sobre informes públicos de Morgan Stanley
          (Reuters, junio 2024), McKinsey (febrero 2025 y enero 2026) y
          Capgemini World Wealth Report (2024, 2025). La cifra final para su
          entidad se modela con sus parámetros reales en la conversación de
          venta.
        </p>
      </div>
    </section>
  );
}

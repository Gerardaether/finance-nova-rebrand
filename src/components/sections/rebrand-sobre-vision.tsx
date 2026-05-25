const leftItems = [
  {
    year: "2026 — 2027",
    title: "La IA agéntica entra en producción dentro del perímetro bancario",
    body: "Lo que en 2024 fue piloto y en 2025 fue prueba de concepto, en 2026 y 2027 se convierte en plataforma productiva dentro de entidades europeas. Las que esperen a 2028 entrarán tarde.",
  },
  {
    year: "2027 — 2028",
    title: "Convergencia regulatoria con presión sobre explicabilidad",
    body: "DORA, MiFID II y la AI Act europea convergen exigiendo trazabilidad y razonamiento explicable. Las soluciones de IA que no fueron diseñadas para esto desde el principio no pasan auditoría.",
  },
] as const;

const rightItems = [
  {
    year: "2028 — 2030",
    title: "El asesor humano sigue, pero no como hoy",
    body: "La decisión y la relación con el cliente siguen siendo del asesor. Lo que cambia es todo lo demás: preparación, análisis, reporting, priorización. La productividad por asesor se multiplica y el modelo de servicio se redefine.",
  },
  {
    year: "Continuo",
    title: "El dato sigue siendo de la entidad",
    body: "El movimiento hacia perímetros soberanos, nubes privadas y arquitecturas read only no es una moda. Es la única arquitectura aceptable para banca privada europea en la próxima década.",
  },
] as const;

function VisionColumn({
  items,
}: {
  items: ReadonlyArray<{ year: string; title: string; body: string }>;
}) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article
          key={item.title}
          className="rounded-[12px] border border-fn-light-3 bg-white px-6 py-6 shadow-[0_4px_16px_rgba(15,27,46,0.06)]"
        >
          <div className="text-sm font-semibold text-fn-gold-dark">
            {item.year}
          </div>
          <h3 className="mt-4 text-[24px] font-semibold leading-[1.2] text-fn-navy">
            {item.title}
          </h3>
          <p className="mt-3 text-[15px] leading-7 text-text-mid">
            {item.body}
          </p>
        </article>
      ))}
    </div>
  );
}

export function RebrandSobreVision() {
  return (
    <section className="px-6 py-[100px] lg:px-8" id="vision">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          Visión
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          Cómo creemos que se transforma la banca patrimonial en los próximos
          cinco años.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          No predicciones de catálogo. Tres convicciones sobre las que está
          construido Financenova.
        </p>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <VisionColumn items={leftItems} />
          <VisionColumn items={rightItems} />
        </div>
      </div>
    </section>
  );
}

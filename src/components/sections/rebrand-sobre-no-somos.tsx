const items = [
  {
    title: "Un copiloto generalista",
    body: "No competimos con asistentes horizontales de productividad. No respondemos preguntas generales ni redactamos correos arbitrarios. Estamos diseñados solo para la operativa patrimonial dentro del perímetro de una entidad.",
  },
  {
    title: "Un LLM con interfaz",
    body: "Los modelos de lenguaje son componentes técnicos que utilizamos, no producto. Lo que vende Financenova es la capa de orquestación, gobierno, conexión al contexto bancario y trazabilidad. Sin eso, un LLM es solo riesgo regulatorio.",
  },
  {
    title: "Un reemplazo del core bancario",
    body: "No reemplazamos Temenos, Avaloq, ni cualquier core transaccional. Nos sentamos por encima en modo solo lectura. Su core sigue siendo el corazón transaccional. Financenova es la capa de inteligencia.",
  },
  {
    title: "Una herramienta de productividad personal",
    body: "No instalamos una extensión, no pedimos al asesor que se suscriba por su cuenta. Vendemos a la entidad, dentro del marco contractual de la entidad, con las garantías que la entidad necesita ofrecer a sus clientes y al regulador.",
  },
] as const;

export function RebrandSobreNoSomos() {
  return (
    <section className="bg-fn-light-2 px-6 py-[100px] lg:px-8" id="no-somos">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          Lo que no somos
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          Diferenciación negativa: cuatro cosas que Financenova no es.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          A veces se entiende mejor qué es una solución cuando se aclara qué no
          es. Estas son las cuatro categorías con las que a veces se nos
          confunde, y por qué no encajamos en ninguna.
        </p>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-[12px] border border-fn-light-3 bg-white px-6 py-6 shadow-[0_4px_16px_rgba(15,27,46,0.06)]"
            >
              <div className="inline-flex rounded-full bg-fn-gold-bg px-3 py-1 text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
                No somos
              </div>
              <h3 className="mt-5 text-[24px] font-semibold text-fn-navy">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-text-mid">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

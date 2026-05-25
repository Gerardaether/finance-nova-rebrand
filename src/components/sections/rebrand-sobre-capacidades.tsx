const capabilities = [
  {
    number: "01",
    years: "+8 años de experiencia",
    title: "Banca privada y asesoramiento patrimonial",
    paragraphs: [
      "Experiencia operativa dentro de entidades financieras europeas, con foco en banca privada y gestión de patrimonios. Conocimiento real del flujo del asesor, de los comités de inversión, de los procesos de suitability y del lenguaje del cliente patrimonial.",
      "Es lo que diferencia construir desde fuera del sector a construir desde dentro.",
    ],
  },
  {
    number: "02",
    years: "+12 años de experiencia",
    title: "Arquitectura tecnológica y sistemas distribuidos",
    paragraphs: [
      "Construyendo sistemas en producción para entornos exigentes y multinacionales. Experiencia en arquitecturas seguras, escalables y mantenibles dentro del perímetro de organizaciones grandes.",
      "Una plataforma que vive dentro de un banco europeo no se improvisa. Se diseña con la disciplina que el sector exige desde la primera línea de código.",
    ],
  },
  {
    number: "03",
    years: "Trayectoria en producto",
    title: "IA agéntica y LLMs aplicados a producto",
    paragraphs: [
      "Especialización técnica en sistemas multiagente y modelos de lenguaje a nivel de producto, no de prototipo. Trayectoria construyendo startups y aplicando IA avanzada en productos que escalan.",
      "La diferencia entre un demo y una plataforma productiva en banca privada es enorme. Aquí trabajamos en el lado de la plataforma productiva.",
    ],
  },
] as const;

export function RebrandSobreCapacidades() {
  return (
    <section className="px-6 py-[100px] lg:px-8" id="capacidades">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          El equipo
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          Tres capacidades que rara vez conviven en el mismo equipo.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          Construir una plataforma como Financenova exige entender el flujo del
          asesor, saber arquitectar sistemas críticos dentro del perímetro de
          una entidad financiera y aplicar IA agéntica a nivel de producto. La
          combinación es la diferencia.
        </p>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <article
              key={capability.number}
              className="rounded-[12px] border border-fn-light-3 bg-white px-6 py-6 shadow-[0_4px_16px_rgba(15,27,46,0.06)]"
            >
              <div className="text-sm font-semibold text-fn-gold-dark">
                {capability.number}
              </div>
              <div className="mt-3 text-sm font-medium text-text-mute">
                {capability.years}
              </div>
              <h3 className="mt-5 text-[24px] font-semibold leading-[1.2] text-fn-navy">
                {capability.title}
              </h3>
              <div className="mt-4 space-y-4 text-[15px] leading-7 text-text-mid">
                {capability.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <blockquote className="mt-10 rounded-[12px] border border-fn-gold bg-fn-gold-bg px-6 py-6 text-[17px] leading-8 text-text-mid">
          La combinación de estas tres capacidades en un mismo equipo, banca
          privada, arquitectura distribuida e IA agéntica, es lo que permite a
          Financenova existir. No es una herramienta construida desde fuera del
          sector. Es una capa pensada por quien conoce el flujo del asesor,
          validada por quien sabe construir sistemas críticos y ejecutada por
          quien aplica IA en producto.
        </blockquote>
      </div>
    </section>
  );
}

const paragraphs = [
  "Durante años, dentro de la banca privada, hemos visto una contradicción que casi nadie reconoce en público: las entidades tienen los datos, tienen los asesores, tienen los clientes y tienen las herramientas. Pero el asesor llega a la reunión sin el contexto que importa, dedica más tiempo a preparar que a asesorar, y la información valiosa se pierde en silos que nadie ha conectado.",
  "La conversación que dio origen a Financenova no era sobre IA. Era sobre por qué un sector que cobra por la calidad del asesoramiento sigue gestionando ese asesoramiento con herramientas pensadas para la oficina del año 2005. Cuando empezamos a juntar las piezas (banca privada vivida desde dentro, arquitectura tecnológica capaz de operar dentro del perímetro de una entidad, IA agéntica que respeta los límites de gobierno bancario), entendimos que lo que faltaba no era una herramienta más. Era una capa. Una capa que viviera entre el core bancario y el asesor, que unificara la información del cliente y que aplicara IA con la disciplina que exige la regulación europea.",
  "Esa capa es Financenova. No es un copiloto generalista, no es un LLM con interfaz, no es un reemplazo del core. Es la capa de IA agéntica diseñada específicamente para la gestión patrimonial de la banca europea.",
] as const;

export function RebrandSobreOrigen() {
  return (
    <section className="bg-fn-light-2 px-6 py-[100px] lg:px-8" id="origen">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          Origen
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          La conversación que dio inicio a Financenova.
        </h2>
        <div className="mt-8 space-y-5 text-[17px] leading-8 text-text-mid">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

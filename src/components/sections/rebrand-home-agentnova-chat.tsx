const features = [
  {
    number: "1",
    title: "Contexto 100% del cliente, no prompts aislados",
    body: "Cada respuesta usa cartera, histórico, mandato, suitability, conversaciones previas y políticas internas de la entidad. No hay que copiarle al modelo lo que sabe el banco.",
  },
  {
    number: "2",
    title: "Cita la fuente de cada dato",
    body: "Cada cifra y cada afirmación lleva su origen: política de inversión, CRM, comité, posición real. Si no hay base verificable, no hay respuesta. Cero alucinación tolerada.",
  },
  {
    number: "3",
    title: "Razonamiento explicable y auditable",
    body: "Cada recomendación se acompaña del razonamiento que llevó a ella. MiFID II y DORA exigen explicabilidad. Agentnova fue diseñado para eso desde el primer commit.",
  },
  {
    number: "4",
    title: "El asesor decide. Agentnova prepara.",
    body: "Nunca ejecuta operaciones por sí mismo. Prioriza, analiza, propone y documenta. La decisión y la firma siguen siendo del asesor humano.",
  },
] as const;

export function RebrandHomeAgentnovaChat() {
  return (
    <section className="bg-fn-light-2 px-6 py-[100px] lg:px-8" id="agentnova">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          Conversación con Agentnova
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          El asesor pregunta. Agentnova responde con contexto, evidencia y cero
          alucinación.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          No es un chatbot. Es un sistema de agentes con acceso al contexto
          completo del cliente, las políticas de inversión de la entidad y el
          mercado en tiempo real. Cada respuesta cita su fuente.
        </p>

        <div className="mt-16 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="rounded-[14px] border border-[#D6D8D1] bg-white p-5 shadow-[0_16px_48px_rgba(15,27,46,0.08)]">
            <div className="flex items-center gap-3 border-b border-[#E5E5E0] pb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-fn-navy text-base font-semibold text-fn-gold">
                A
              </div>
              <div>
                <div className="font-semibold text-fn-navy">Agentnova</div>
                <div className="text-sm text-text-mute">
                  Activo · Contexto cargado: Carlos Martínez
                </div>
              </div>
            </div>

            <div className="space-y-5 pt-5">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fn-navy text-xs font-semibold text-white">
                  MR
                </div>
                <div>
                  <div className="text-xs text-text-mute">10:14</div>
                  <div className="mt-1 rounded-[12px] bg-fn-light px-4 py-3 text-[15px] leading-7 text-text-mid">
                    Agentnova, revisa la cartera de Carlos Martínez y prepárame
                    prioridades para la reunión de las 10:30.
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fn-gold text-xs font-semibold text-fn-dark">
                  A
                </div>
                <div className="flex-1">
                  <div className="text-xs text-text-mute">
                    10:14 · 3 segundos
                  </div>
                  <div className="mt-1 rounded-[12px] bg-fn-light px-4 py-4 text-[15px] leading-7 text-text-mid">
                    He revisado la cartera de Carlos Martínez (2,4 M€, perfil
                    MiFID Moderado). Tres puntos clave para tu reunión:
                    <div className="mt-4 rounded-[10px] border border-[#E5E5E0] bg-white p-4">
                      <div className="font-semibold text-fn-navy">
                        1. Desviación de asignación
                      </div>
                      <div className="mt-3 flex items-center justify-between text-sm">
                        <span>Renta variable europea actual</span>
                        <span className="font-semibold text-fn-navy">38,3%</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-sm">
                        <span>Objetivo según perfil</span>
                        <span className="font-semibold text-fn-navy">30,0%</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-sm">
                        <span>Desviación</span>
                        <span className="font-semibold text-status-amber">
                          +8,3 p.p.
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 text-sm">
                      Recomendación de rebalanceo disponible, alineada con
                      política de inversión interna.{" "}
                      <span className="rounded bg-fn-gold-bg px-2 py-1 text-[11px] font-semibold text-fn-gold-dark">
                        POL.INV V4.2
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fn-navy text-xs font-semibold text-white">
                  MR
                </div>
                <div>
                  <div className="text-xs text-text-mute">10:16</div>
                  <div className="mt-1 rounded-[12px] bg-fn-light px-4 py-3 text-[15px] leading-7 text-text-mid">
                    ¿Y la elegibilidad para private equity?
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fn-gold text-xs font-semibold text-fn-dark">
                  A
                </div>
                <div className="flex-1">
                  <div className="text-xs text-text-mute">
                    10:16 · 2 segundos
                  </div>
                  <div className="mt-1 rounded-[12px] bg-fn-light px-4 py-4 text-[15px] leading-7 text-text-mid">
                    Tras la última aportación (15/01), el cliente alcanza los
                    criterios de elegibilidad de la entidad para fondos de
                    private equity en banca privada.
                    <div className="mt-4 rounded-[10px] border border-[#E5E5E0] bg-white p-4">
                      <div className="flex items-center justify-between text-sm">
                        <span>Umbral mínimo entidad</span>
                        <span className="font-semibold text-fn-navy">2,0 M€</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-sm">
                        <span>AUM actual cliente</span>
                        <span className="font-semibold text-fn-navy">2,4 M€</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-sm">
                        <span>Knowledge test MiFID</span>
                        <span className="font-semibold text-status-green">
                          Vigente
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 text-sm">
                      El cliente expresó interés en private equity en la reunión
                      de 12/02 (referencia CRM 4471). Puedo preparar dossier
                      comparativo de los 3 fondos de PE disponibles si lo
                      confirmas.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-[12px] border border-[#E5E5E0] bg-white px-6 py-6 shadow-[0_1px_2px_rgba(15,27,46,0.04)]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-fn-gold-bg text-sm font-semibold text-fn-gold-dark">
                  {feature.number}
                </div>
                <h3 className="text-xl font-semibold text-fn-navy">
                  {feature.title}
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-text-mid">
                  {feature.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

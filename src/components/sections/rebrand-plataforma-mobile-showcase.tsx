const mobileFeatures = [
  {
    icon: "◔",
    title: "Notificaciones que importan, no spam",
    body: "Push inteligente solo cuando hay algo que requiere atención del asesor. Cada alerta lleva contexto, no solo titular.",
  },
  {
    icon: "◕",
    title: "Brief de cliente en 5 segundos",
    body: "Antes de entrar a una reunión imprevista, el asesor consulta el brief del cliente con todo el contexto necesario.",
  },
  {
    icon: "◓",
    title: "Propuestas firmables con trazabilidad",
    body: "Aprobación remota de propuestas generadas por Agentnova. Cada acción queda registrada con evidencia auditable bajo MiFID II.",
  },
  {
    icon: "◒",
    title: "Mismo perímetro de seguridad",
    body: "La app móvil opera dentro de la misma arquitectura segura que el escritorio. Cifrado end to end, autenticación reforzada y auditoría continua.",
  },
] as const;

export function RebrandPlataformaMobileShowcase() {
  return (
    <section className="px-6 py-[100px] lg:px-8" id="movil">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          Movilidad sin fricción
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          Agentnova también en el bolsillo del asesor.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          El asesor patrimonial no vive sentado en una oficina. Está en
          reuniones fuera, en desplazamientos, entre llamadas. Agentnova le
          acompaña con notificaciones inteligentes, briefs consultables y
          propuestas firmables desde el móvil con plena trazabilidad.
        </p>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
          <div className="space-y-4">
            {mobileFeatures.map((feature) => (
              <article
                key={feature.title}
                className="flex gap-4 rounded-[12px] border border-fn-light-3 bg-white px-6 py-6 shadow-[0_4px_16px_rgba(15,27,46,0.06)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-fn-gold-bg text-xl text-fn-gold-dark">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-fn-navy">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-text-mid">
                    {feature.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-auto w-full max-w-[320px] rounded-[40px] bg-fn-dark p-3 shadow-[0_16px_48px_rgba(15,27,46,0.24)]">
            <div className="mx-auto h-6 w-28 rounded-b-[18px] bg-black/60" />
            <div className="mt-2 rounded-[30px] bg-fn-light px-4 pb-5 pt-3">
              <div className="flex items-center justify-between text-[11px] font-semibold text-fn-navy">
                <span>9:41</span>
                <span>5G</span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm font-bold text-fn-navy">
                  Finance<span className="text-fn-gold">nova</span>
                </div>
                <div className="text-[11px] text-text-mute">Hoy</div>
              </div>

              <div className="mt-4 rounded-[16px] border border-[rgba(212,155,58,0.25)] bg-fn-gold-bg px-4 py-4">
                <div className="text-[11px] text-fn-gold-dark">
                  Alerta 06:58 · Agentnova
                </div>
                <div className="mt-1 text-sm font-semibold text-fn-navy">
                  Carlos Martínez · Desviación detectada
                </div>
                <div className="mt-2 text-[13px] leading-6 text-text-mid">
                  Renta variable europea +8,3 p.p. sobre objetivo. Brief listo
                  para la reunión de las 10:30.
                </div>
              </div>

              <div className="mt-5 text-[11px] font-semibold uppercase tracking-[2px] text-fn-gold-dark">
                Prioridades hoy
              </div>

              <div className="mt-3 rounded-[16px] border border-fn-light-3 bg-white px-4 py-4 shadow-[0_4px_16px_rgba(15,27,46,0.06)]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fn-navy text-xs font-semibold text-white">
                      CM
                    </div>
                    <div>
                      <div className="font-semibold text-fn-navy">
                        Carlos Martínez
                      </div>
                      <div className="text-xs text-text-mute">10:30 · 2,4 M€</div>
                    </div>
                  </div>
                  <span className="rounded bg-[rgba(212,155,58,0.12)] px-2 py-1 text-[11px] font-semibold text-status-amber">
                    Brief
                  </span>
                </div>
                <div className="mt-3 text-[13px] leading-6 text-text-mid">
                  Rebalanceo propuesto. Oportunidad de private equity tras nueva
                  elegibilidad.
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="flex-1 rounded-[10px] border border-fn-light-3 px-3 py-2 text-center text-xs font-semibold text-fn-navy">
                    Ver brief
                  </div>
                  <div className="flex-1 rounded-[10px] bg-fn-gold px-3 py-2 text-center text-xs font-semibold text-fn-dark">
                    Llamar
                  </div>
                </div>
              </div>

              <div className="mt-3 rounded-[16px] border border-fn-light-3 bg-white px-4 py-4 shadow-[0_4px_16px_rgba(15,27,46,0.06)]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fn-navy text-xs font-semibold text-white">
                      AG
                    </div>
                    <div>
                      <div className="font-semibold text-fn-navy">
                        Ana García
                      </div>
                      <div className="text-xs text-text-mute">12:00 · 1,8 M€</div>
                    </div>
                  </div>
                  <span className="rounded bg-[rgba(45,159,111,0.12)] px-2 py-1 text-[11px] font-semibold text-status-green">
                    Op.
                  </span>
                </div>
                <div className="mt-3 text-[13px] leading-6 text-text-mid">
                  Liquidez detectada en cuenta corriente. Propuesta lista.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

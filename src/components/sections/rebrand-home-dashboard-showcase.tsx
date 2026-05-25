const sidebarItems = [
  ["Asesoramiento"],
  ["Centro del asesor", "◆", true],
  ["Clientes", "◐", false, "247"],
  ["Carteras", "◑"],
  ["Oportunidades", "◇", false, "3"],
  ["Agentnova"],
  ["Conversación", "◈"],
  ["Briefs", "○", false, "9"],
  ["Alertas", "●"],
  ["Reporting"],
  ["Informes", "▤"],
  ["Compliance", "▥"],
] as const;

const clients = [
  {
    initials: "CM",
    name: "Carlos Martínez",
    detail: "MiFID Moderado · Cliente desde 2017",
    aum: "2,4 M€",
    sub: "+3,2% YTD",
    tags: ["Desviación", "Reunión 10:30"],
    tagClasses: [
      "bg-[rgba(212,155,58,0.12)] text-status-amber",
      "bg-[rgba(74,122,179,0.12)] text-status-blue",
    ],
    priority: true,
  },
  {
    initials: "AG",
    name: "Ana García",
    detail: "MiFID Equilibrado · Cliente desde 2019",
    aum: "1,8 M€",
    sub: "+5,8% YTD",
    tags: ["Oportunidad", "Reunión 12:00"],
    tagClasses: [
      "bg-[rgba(45,159,111,0.12)] text-status-green",
      "bg-[rgba(74,122,179,0.12)] text-status-blue",
    ],
    priority: false,
  },
  {
    initials: "LF",
    name: "Luis Fernández",
    detail: "MiFID Dinámico · Cliente desde 2014",
    aum: "5,1 M€",
    sub: "+7,1% YTD",
    tags: ["Suitability vence", "Reunión 15:00"],
    tagClasses: [
      "bg-[rgba(199,91,91,0.12)] text-status-red",
      "bg-[rgba(74,122,179,0.12)] text-status-blue",
    ],
    priority: false,
  },
  {
    initials: "MJ",
    name: "María José Vidal",
    detail: "MiFID Conservador · Cliente desde 2021",
    aum: "980 K€",
    sub: "+1,4% YTD",
    tags: ["Liquidez"],
    tagClasses: ["bg-[rgba(45,159,111,0.12)] text-status-green"],
    priority: false,
  },
  {
    initials: "JR",
    name: "Joaquín Ribó",
    detail: "MiFID Equilibrado · Cliente desde 2020",
    aum: "3,2 M€",
    sub: "+4,9% YTD",
    tags: ["Rebalanceo"],
    tagClasses: ["bg-[rgba(212,155,58,0.12)] text-status-amber"],
    priority: false,
  },
] as const;

const briefItems = [
  "Rebalanceo propuesto a perfil objetivo. ",
  "Renta fija corporativa europea como ventana de entrada actual. ",
  "Cliente preguntó por private equity en última reunión. Revisar elegibilidad ahora con AUM ampliado. ",
] as const;

const briefSources = ["POLÍTICA INV.", "CIO COMITÉ", "CRM 12/02"] as const;

export function RebrandHomeDashboardShowcase() {
  return (
    <section className="px-6 py-[100px] lg:px-8" id="producto">
      <div className="mx-auto w-full max-w-[1240px]">
        <span className="block text-xs font-semibold uppercase tracking-[2px] text-fn-gold-dark">
          El asesor abre Financenova
        </span>
        <h2 className="mt-5 max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-1px] text-fn-navy lg:text-[42px]">
          Esto es lo primero que ve por la mañana.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-text-mid">
          El centro del asesor unifica la actividad diaria: clientes
          priorizados por IA según urgencia y oportunidad, alertas activas,
          briefs listos para cada reunión y métricas de compliance. Sin abrir
          tres herramientas. Sin reentrar datos.
        </p>

        <div className="mt-16 overflow-hidden rounded-[18px] border border-[#D6D8D1] bg-white shadow-[0_16px_48px_rgba(15,27,46,0.12)]">
          <div className="flex flex-col gap-4 border-b border-[#E5E5E0] px-5 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-6">
            <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-5">
              <div className="text-lg font-bold tracking-[-0.5px] text-fn-navy">
                Finance<span className="text-fn-gold">nova</span>
              </div>
              <div className="text-sm text-text-mute">
                Centro del asesor / Hoy
              </div>
            </div>
            <input
              aria-label="Buscar cliente, cartera, documento"
              className="w-full rounded-[8px] border border-[#E5E5E0] bg-fn-light px-4 py-2.5 text-sm text-text-mute lg:max-w-[360px]"
              defaultValue=""
              disabled
              placeholder="Buscar cliente, cartera, documento..."
            />
            <div className="flex items-center gap-3 text-sm font-medium text-fn-navy">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-fn-navy text-xs font-semibold text-white">
                MR
              </div>
              <span>María Rodríguez</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-[240px_minmax(0,1fr)]">
            <aside className="hidden border-r border-[#E5E5E0] bg-fn-light-2 px-4 py-6 lg:block">
              {sidebarItems.map((item, index) =>
                item.length === 1 ? (
                  <div
                    key={`${item[0]}-${index}`}
                    className="mb-3 mt-4 text-[11px] font-semibold uppercase tracking-[1px] text-text-mute first:mt-0"
                  >
                    {item[0]}
                  </div>
                ) : (
                  <div
                    key={`${item[0]}-${index}`}
                    className={`mb-2 flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm ${
                      item[2]
                        ? "bg-fn-gold-bg text-fn-navy"
                        : "text-text-mid hover:bg-white"
                    }`}
                  >
                    <span className="text-fn-gold">{item[1]}</span>
                    <span className="flex-1">{item[0]}</span>
                    {item[3] ? (
                      <span className="rounded bg-white px-2 py-0.5 text-[11px] text-text-mute">
                        {item[3]}
                      </span>
                    ) : null}
                  </div>
                )
              )}
            </aside>

            <main className="p-5 lg:p-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <h3 className="text-[30px] font-semibold tracking-[-0.8px] text-fn-navy">
                    Buenos días, María
                  </h3>
                  <p className="mt-2 max-w-[720px] text-[15px] leading-7 text-text-mid">
                    9 reuniones hoy. Agentnova ha preparado todos los briefs. 3
                    oportunidades comerciales detectadas durante la noche.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button className="rounded-[8px] border border-[#E5E5E0] px-4 py-2.5 text-sm font-medium text-fn-navy">
                    + Nueva propuesta
                  </button>
                  <button className="rounded-[8px] bg-fn-gold px-4 py-2.5 text-sm font-semibold text-fn-dark">
                    Ver brief reunión 10:30
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {[
                  ["Clientes activos", "247", "+8 este mes", ""],
                  ["AUM gestionado", "€ 198M", "+€ 6,2M este trim.", ""],
                  [
                    "Oportunidades abiertas",
                    "3",
                    "Potencial €1,9M AUM",
                    "text-fn-gold",
                  ],
                  [
                    "Compliance score",
                    "100%",
                    "MiFID II · GDPR · DORA",
                    "",
                  ],
                ].map(([label, value, sub, extra]) => (
                  <div
                    key={label}
                    className="rounded-[10px] border border-[#E5E5E0] bg-fn-light px-4 py-4"
                  >
                    <div className="text-[11px] uppercase tracking-[0.5px] text-text-mute">
                      {label}
                    </div>
                    <div className={`mt-2 text-[28px] font-bold text-fn-navy ${extra}`}>
                      {value}
                    </div>
                    <div
                      className={`mt-1 text-sm ${
                        sub.includes("+") ? "text-status-green" : "text-text-mid"
                      }`}
                    >
                      {sub}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
                <section className="rounded-[12px] border border-[#E5E5E0] bg-white p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold text-fn-navy">
                      Cartera priorizada hoy · 12 clientes
                    </div>
                    <div className="text-sm font-medium text-fn-gold-dark">
                      Ver todos →
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    {clients.map((client) => (
                      <div
                        key={client.name}
                        className={`grid gap-3 rounded-[10px] border px-4 py-4 lg:grid-cols-[48px_minmax(0,1.2fr)_120px_minmax(0,1fr)_auto] lg:items-center ${
                          client.priority
                            ? "border-fn-gold bg-fn-gold-bg"
                            : "border-[#E5E5E0] bg-fn-light"
                        }`}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-fn-navy text-sm font-semibold text-white">
                          {client.initials}
                        </div>
                        <div>
                          <div className="font-semibold text-fn-navy">
                            {client.name}
                          </div>
                          <div className="text-sm text-text-mid">
                            {client.detail}
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-fn-navy">
                            {client.aum}
                          </div>
                          <div className="text-sm text-status-green">
                            {client.sub}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {client.tags.map((tag, index) => (
                            <span
                              key={tag}
                              className={`rounded-[4px] px-2.5 py-1 text-xs font-semibold ${client.tagClasses[index]}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <button className="rounded-[8px] border border-[#D1B56C] px-3 py-2 text-sm font-semibold text-fn-gold-dark">
                          Brief
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-[12px] border border-[#E5E5E0] bg-white p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold text-fn-navy">
                      Brief reunión 10:30 · Carlos Martínez
                    </div>
                    <div className="text-sm font-medium text-fn-gold-dark">
                      Generado por Agentnova
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-fn-navy text-sm font-semibold text-white">
                        CM
                      </div>
                      <div>
                        <h4 className="font-semibold text-fn-navy">
                          Carlos Martínez
                        </h4>
                        <div className="text-sm text-text-mid">
                          MiFID Moderado · 2,4 M€ · Última reunión 12/02
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 space-y-5">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[1px] text-fn-gold-dark">
                          Contexto
                        </div>
                        <div className="mt-2 text-[15px] leading-7 text-text-mid">
                          Cliente con desviación de 8,3 p.p. respecto a
                          asignación objetivo en renta variable europea, derivada
                          del rally de marzo.{" "}
                          <span className="rounded bg-fn-gold-bg px-2 py-1 text-[11px] font-semibold text-fn-gold-dark">
                            FUENTE: CARTERA
                          </span>
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[1px] text-fn-gold-dark">
                          Hablar de
                        </div>
                        <ul className="mt-2 space-y-2 text-[15px] leading-7 text-text-mid">
                          {briefItems.map((item, index) => (
                            <li key={item}>
                              {item}
                              <span className="rounded bg-fn-gold-bg px-2 py-1 text-[11px] font-semibold text-fn-gold-dark">
                                {briefSources[index]}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[1px] text-fn-gold-dark">
                          No mencionar
                        </div>
                        <div className="mt-2 text-[15px] leading-7 text-text-mid">
                          Productos estructurados a corto. Cliente manifestó
                          rechazo en sesión anterior.{" "}
                          <span className="rounded bg-fn-gold-bg px-2 py-1 text-[11px] font-semibold text-fn-gold-dark">
                            CRM 12/02
                          </span>
                        </div>
                      </div>
                    </div>

                    <button className="mt-6 w-full rounded-[8px] bg-fn-gold px-4 py-3 text-sm font-semibold text-fn-dark">
                      Abrir brief completo
                    </button>
                  </div>
                </section>
              </div>
            </main>
          </div>
        </div>

        <div className="mt-6 rounded-[10px] border border-fn-light-3 bg-fn-light-2 px-5 py-4 text-[15px] leading-7 text-text-mid">
          <strong className="font-semibold text-fn-navy">
            Lo que el asesor no ve, pero está pasando.
          </strong>{" "}
          Esa cartera priorizada no es un orden alfabético: es Agentnova
          ranqueando los 247 clientes activos según urgencia, oportunidad
          detectada y compliance pendiente. El brief de Carlos Martínez se
          generó a las 7:02 esta mañana. Cada dato lleva su fuente trazable.
        </div>
      </div>
    </section>
  );
}

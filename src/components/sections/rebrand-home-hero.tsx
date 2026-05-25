import { RebrandButton } from "@/components/sections/rebrand-button";

const pills = [
  "Contexto 100% del cliente",
  "Sistema de agentes IA",
  "Integración read only",
];

const previewMetrics = [
  { label: "A llamar hoy", value: "12", sub: "Priorizados por IA", gold: true },
  { label: "Oportunidades", value: "3", sub: "Detectadas hoy", gold: false },
  { label: "Briefs listos", value: "9", sub: "De 9 reuniones", gold: false },
] as const;

const previewClients = [
  {
    initials: "CM",
    name: "Carlos Martínez",
    meta: "MiFID Moderado · 2,4 M€ · Reunión 10:30",
    badge: "Desviación",
    badgeClass:
      "border border-[rgba(212,155,58,0.3)] bg-[rgba(212,155,58,0.18)] text-[#E5B86A]",
    priority: true,
  },
  {
    initials: "AG",
    name: "Ana García",
    meta: "MiFID Equilibrado · 1,8 M€ · Liquidez detectada",
    badge: "Oportunidad",
    badgeClass:
      "border border-[rgba(45,159,111,0.3)] bg-[rgba(45,159,111,0.16)] text-[#4DC892]",
    priority: false,
  },
  {
    initials: "LF",
    name: "Luis Fernández",
    meta: "MiFID Dinámico · 5,1 M€ · Suitability vence",
    badge: "Revisión",
    badgeClass:
      "border border-[rgba(74,122,179,0.3)] bg-[rgba(74,122,179,0.16)] text-[#6DA0D8]",
    priority: false,
  },
] as const;

export function RebrandHomeHero() {
  return (
    <section className="fn-rebrand-hero bg-fn-dark px-6 py-[100px] text-white lg:px-8 lg:py-[120px]">
      <div className="relative z-10 mx-auto grid w-full max-w-[1240px] gap-12 lg:grid-cols-[minmax(0,1fr)_560px] lg:items-center lg:gap-[60px]">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-[2px] text-fn-gold">
            Private Banking · Wealth Management · Banca patrimonial
            institucional
          </span>
          <h1 className="mt-7 text-[40px] font-bold leading-[1.05] tracking-[-1.5px] lg:text-[56px]">
            La capa de IA agéntica para la{" "}
            <span className="bg-[linear-gradient(90deg,#C9A961,#D4B675)] bg-clip-text text-transparent">
              gestión patrimonial de la banca europea.
            </span>
          </h1>
          <p className="mt-7 max-w-[640px] text-lg leading-[1.65] text-light-dim">
            Financenova se sitúa entre el core bancario y el asesor
            patrimonial. Unifica la información del cliente, automatiza el
            flujo del asesor y aplica un sistema de agentes de IA con
            trazabilidad, explicabilidad y cero alucinación. Diseñada desde el
            primer día para banca privada europea: MiFID II, DORA y GDPR
            nativos.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {pills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-2 rounded-[20px] border border-white/8 px-[14px] py-[7px] text-xs text-light-dim"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-fn-gold" />
                {pill}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <RebrandButton href="/#contacto">
              Solicitar reunión con el equipo
            </RebrandButton>
            <RebrandButton href="/plataforma" variant="ghost-dark">
              Ver la plataforma
            </RebrandButton>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/8 bg-fn-dark-3 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
          <div className="flex items-center justify-between border-b border-white/8 bg-fn-dark-2 px-[18px] py-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
            </div>
            <div className="font-mono text-[11px] text-light-mute">
              financenova.app / asesor / centro
            </div>
            <div className="w-10" />
          </div>

          <div className="relative p-[18px]">
            <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-[12px] border border-[rgba(212,155,58,0.3)] bg-[rgba(212,155,58,0.12)] px-2 py-1 text-[10px] text-[#E5B86A]">
              <span className="fn-rebrand-pulse-dot" />
              <span>3 alertas activas</span>
            </div>

            <div className="mb-4 flex items-start justify-between">
              <div>
                <div className="mb-1 text-[13px] text-light-dim">
                  Buenos días, María
                </div>
                <div className="text-lg font-semibold text-white">
                  Centro del asesor
                </div>
              </div>
              <div className="text-[11px] uppercase tracking-[0.5px] text-light-mute">
                Mar 19 · 08:42
              </div>
            </div>

            <div className="mb-4 grid gap-2.5 md:grid-cols-3">
              {previewMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-md border border-white/8 bg-white/3 p-3"
                >
                  <div className="mb-1.5 text-[10px] uppercase tracking-[0.5px] text-light-mute">
                    {metric.label}
                  </div>
                  <div
                    className={`text-[18px] font-bold ${metric.gold ? "text-fn-gold" : "text-white"}`}
                  >
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-[10px] text-light-mute">
                    {metric.sub}
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-2 text-[11px] font-semibold uppercase tracking-[1px] text-fn-gold">
              Prioridad de hoy
            </div>

            {previewClients.map((client) => (
              <div
                key={client.name}
                className={`mb-1.5 flex items-center justify-between rounded-md border px-3 py-2.5 text-xs ${
                  client.priority
                    ? "border-fn-gold bg-[rgba(201,169,97,0.06)]"
                    : "border-white/8 bg-white/2"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[linear-gradient(135deg,#1A2D52,#0A1428)] text-[11px] font-semibold text-fn-gold">
                    {client.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{client.name}</div>
                    <div className="text-[10px] text-light-mute">
                      {client.meta}
                    </div>
                  </div>
                </div>
                <span
                  className={`rounded-[3px] px-2 py-[3px] text-[10px] font-semibold tracking-[0.3px] ${client.badgeClass}`}
                >
                  {client.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

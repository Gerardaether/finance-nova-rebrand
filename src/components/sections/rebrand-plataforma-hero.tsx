import { RebrandButton } from "@/components/sections/rebrand-button";

export function RebrandPlataformaHero() {
  return (
    <section className="fn-rebrand-hero bg-fn-dark px-6 py-[100px] text-white lg:px-8 lg:py-[120px]">
      <div className="relative z-10 mx-auto w-full max-w-[1240px]">
        <div className="max-w-[900px]">
          <span className="inline-block text-xs font-semibold uppercase tracking-[2px] text-fn-gold">
            Plataforma
          </span>
          <h1 className="mt-7 text-[40px] font-bold leading-[1.05] tracking-[-1.5px] lg:text-[56px]">
            Cómo funciona Financenova{" "}
            <span className="bg-[linear-gradient(90deg,#C9A961,#D4B675)] bg-clip-text text-transparent">
              por dentro.
            </span>
          </h1>
          <p className="mt-7 max-w-[640px] text-lg leading-[1.65] text-light-dim">
            Arquitectura, módulos, integración y despliegue. Una vista técnica
            de la capa de IA agéntica que vive dentro del perímetro de su
            entidad. Pensada para CIO, Head of IT y responsables de
            arquitectura.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <RebrandButton href="/#contacto">
              Hablar con el equipo técnico
            </RebrandButton>
            <RebrandButton href="/" variant="ghost-dark">
              Ver propuesta de valor
            </RebrandButton>
          </div>
        </div>
      </div>
    </section>
  );
}

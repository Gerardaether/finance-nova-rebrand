import { RebrandButton } from "@/components/sections/rebrand-button";

export function RebrandSobreHero() {
  return (
    <section className="fn-rebrand-hero bg-fn-dark px-6 py-[100px] text-white lg:px-8 lg:py-[120px]">
      <div className="relative z-10 mx-auto w-full max-w-[1240px]">
        <div className="max-w-[900px]">
          <span className="inline-block text-xs font-semibold uppercase tracking-[2px] text-fn-gold">
            Sobre nosotros
          </span>
          <h1 className="mt-7 text-[40px] font-bold leading-[1.05] tracking-[-1.5px] lg:text-[56px]">
            Por qué{" "}
            <span className="bg-[linear-gradient(90deg,#C9A961,#D4B675)] bg-clip-text text-transparent">
              existe Financenova.
            </span>
          </h1>
          <p className="mt-7 max-w-[640px] text-lg leading-[1.65] text-light-dim">
            Una capa de IA agéntica para banca patrimonial europea solo puede
            ser construida por un equipo que entienda banca privada,
            arquitectura crítica e IA aplicada al mismo tiempo. Esta es esa
            combinación.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <RebrandButton href="/#contacto">Hablar con el equipo</RebrandButton>
            <RebrandButton href="/" variant="ghost-dark">
              Volver al inicio
            </RebrandButton>
          </div>
        </div>
      </div>
    </section>
  );
}

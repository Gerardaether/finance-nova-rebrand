import { RebrandButton } from "@/components/sections/rebrand-button";

export function RebrandCta() {
  return (
    <section
      className="fn-rebrand-cta bg-fn-dark py-24 text-center text-white"
      id="contacto"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col items-center px-6 lg:px-8">
        <h2 className="max-w-[820px] text-[34px] font-bold leading-[1.15] tracking-[-1px] lg:text-[42px]">
          Hablemos de cómo se vería Financenova dentro de su entidad.
        </h2>
        <p className="mt-6 max-w-[720px] text-lg leading-[1.65] text-light-dim">
          Una primera conversación de 30 minutos con nuestro equipo es
          suficiente para entender el encaje y discutir un POC remunerado
          adaptado a su realidad.
        </p>
        <RebrandButton className="mt-10" href="mailto:info@financenova.ai">
          Solicitar reunión con el equipo
        </RebrandButton>
        <p className="mt-5 text-sm text-light-dim">
          Atendemos personalmente cada solicitud. La primera conversación es
          con el equipo fundador.
        </p>
      </div>
    </section>
  );
}

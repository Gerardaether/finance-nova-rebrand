import Footer from "@/components/sections/footer";
import Navbar from "@/components/sections/navbar";

export default function AvisoLegalPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--fn-bg)", color: "var(--fn-text)" }}>
      <Navbar />

      <main className="px-6 pt-36 pb-24 lg:px-8">
        <section className="mx-auto max-w-[980px]">
          <div
            className="rounded-2xl p-6 md:p-10"
            style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-border)" }}
          >
            <h1 className="text-[34px] font-semibold tracking-[-0.02em] md:text-[44px]">Aviso Legal</h1>
            <p className="mt-2 text-[14px]" style={{ color: "var(--fn-text-muted)" }}>
              Última actualización: Marzo 2026
            </p>

            <div className="mt-8 space-y-8 text-[15px] leading-7" style={{ color: "var(--fn-text-muted)" }}>
              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  1. Datos Identificativos
                </h2>
                <p className="mt-3">
                  En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y
                  de Comercio Electrónico, se informa a los usuarios de los siguientes datos:
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-6">
                  <li>Denominación social: Financenova Solutions SL</li>
                  <li>CIF: B26849224</li>
                  <li>Domicilio social: Av. Porto da Coruña 3, 15003 A Coruña, España</li>
                  <li>
                    Email: <a href="mailto:info@financenova.ai" className="underline">info@financenova.ai</a>
                  </li>
                  <li>
                    Actividad: Prestación de software como servicio (SaaS) para asesoramiento financiero, automatización
                    operativa y analítica para entidades y equipos profesionales.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  2. Objeto del Sitio Web
                </h2>
                <p className="mt-3">
                  El presente sitio web tiene como finalidad proporcionar información sobre la plataforma SaaS de
                  Financenova, sus funcionalidades, condiciones de acceso y servicios profesionales complementarios,
                  así como facilitar el contacto con potenciales clientes y colaboradores.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  3. Condiciones de Acceso y Uso
                </h2>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  3.1 Carácter Gratuito
                </h3>
                <p className="mt-2">
                  El acceso al sitio web de Financenova es gratuito, salvo en lo relativo al coste de la conexión a
                  través de la red de telecomunicaciones suministrada por el proveedor de acceso contratado por el
                  usuario.
                </p>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  3.2 Registro de Usuarios
                </h3>
                <p className="mt-2">
                  Con carácter general, la prestación de servicios informativos en el sitio web no exige la previa
                  suscripción o registro de los usuarios. No obstante, para el envío de consultas a través de formularios
                  será necesario proporcionar datos de contacto. El acceso a la plataforma SaaS sí podrá requerir alta
                  de usuario y aceptación contractual específica.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  4. Responsabilidades
                </h2>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  4.1 Información del Sitio Web
                </h3>
                <p className="mt-2">
                  Financenova se esfuerza por mantener actualizada la información contenida en su sitio web, si bien no
                  garantiza la exactitud, completitud o actualidad de la misma.
                </p>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  4.2 Disponibilidad Técnica
                </h3>
                <p className="mt-2">
                  Financenova no garantiza la disponibilidad y continuidad del funcionamiento del sitio web, ni se hace
                  responsable de los daños que puedan derivarse de la falta de disponibilidad o de continuidad del
                  funcionamiento del mismo.
                </p>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  4.3 Enlaces Externos
                </h3>
                <p className="mt-2">
                  El sitio web puede contener enlaces a otros sitios web. Financenova no se hace responsable del
                  contenido de dichos sitios web ni de las medidas adoptadas relativas a la privacidad o el tratamiento
                  de datos personales que puedan recabar.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  5. Propiedad Intelectual e Industrial
                </h2>
                <p className="mt-3">
                  Todos los contenidos del sitio web de Financenova, incluyendo a título enunciativo textos,
                  fotografías, gráficos, imágenes, iconos, tecnología, software, enlaces, contenidos audiovisuales,
                  diseño gráfico y códigos fuente, son propiedad intelectual de Financenova o de terceros licenciantes,
                  sin que puedan entenderse cedidos al usuario derechos de explotación sobre los mismos.
                </p>
                <p className="mt-2">
                  Quedan expresamente prohibidas la reproducción, distribución y comunicación pública, incluida la
                  modalidad de puesta a disposición, de la totalidad o parte de los contenidos de esta página web con
                  fines comerciales, en cualquier soporte y por cualquier medio técnico, sin autorización expresa de
                  Financenova.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  6. Exclusión de Garantías
                </h2>
                <p className="mt-3">
                  Financenova no se hace responsable del uso que terceros puedan hacer de la información publicada en su
                  sitio web, ni de los daños sufridos o pérdidas económicas que de forma directa o indirecta produzcan o
                  puedan producir:
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Pérdidas económicas ocasionadas por un mal funcionamiento del sitio web.</li>
                  <li>Pérdidas económicas ocasionadas por malentendidos derivados del contenido de la información.</li>
                  <li>Virus informáticos que puedan infectar el equipo del usuario como consecuencia del acceso.</li>
                  <li>Daños producidos por la información obtenida a través de enlaces a otros sitios web.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  7. Modificación del Aviso Legal
                </h2>
                <p className="mt-3">
                  Financenova se reserva el derecho de efectuar, sin previo aviso, las modificaciones que considere
                  oportunas en su sitio web, pudiendo cambiar, suprimir o añadir tanto los contenidos y servicios que se
                  presten a través del mismo como la forma en la que estos aparezcan presentados o localizados.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  8. Legislación Aplicable y Jurisdicción
                </h2>
                <p className="mt-3">Las presentes condiciones se rigen por la legislación española.</p>
                <p className="mt-2">
                  Para cualquier controversia que pudiera derivarse del acceso o uso del sitio web, Financenova y el
                  usuario acuerdan someterse a los juzgados y tribunales del domicilio del usuario. No obstante, en el
                  caso de que el usuario tenga su domicilio fuera de España, Financenova y el usuario se someten, con
                  renuncia expresa a cualquier otro fuero, a los juzgados y tribunales de A Coruña.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  9. Contacto
                </h2>
                <p className="mt-3">
                  En caso de que el usuario tenga cualquier duda acerca de las presentes condiciones legales o cualquier
                  comentario sobre este sitio web, puede dirigirse a:
                </p>
                <p className="mt-2">
                  Email: <a href="mailto:info@financenova.ai" className="underline">info@financenova.ai</a>
                </p>
                <p>Dirección postal: Av. Porto da Coruña 3, 15003 A Coruña, España</p>
              </section>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

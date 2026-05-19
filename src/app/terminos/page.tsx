import Footer from "@/components/sections/footer";
import Navbar from "@/components/sections/navbar";

export default function TerminosPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--fn-bg)", color: "var(--fn-text)" }}>
      <Navbar />

      <main className="px-6 pt-36 pb-24 lg:px-8">
        <section className="mx-auto max-w-[980px]">
          <div className="rounded-2xl p-6 md:p-10" style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-border)" }}>
            <h1 className="text-[34px] font-semibold tracking-[-0.02em] md:text-[44px]">Términos de Servicio</h1>
            <p className="mt-2 text-[14px]" style={{ color: "var(--fn-text-muted)" }}>
              Última actualización: Marzo 2026
            </p>

            <div className="mt-8 space-y-8 text-[15px] leading-7" style={{ color: "var(--fn-text-muted)" }}>
              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  1. Identificación y Contacto
                </h2>
                <p className="mt-3">
                  Los presentes términos regulan el uso del sitio web y los servicios ofrecidos por Financenova Solutions SL,
                  con CIF B26849224, sociedad española con domicilio social en Av. Porto da Coruña 3, 15003 A Coruña,
                  España.
                </p>
                <p className="mt-2">
                  Contacto: <a href="mailto:info@financenova.ai" className="underline">info@financenova.ai</a>
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  2. Objeto y Ámbito
                </h2>
                <p className="mt-3">
                  Estos términos tienen por objeto regular las condiciones de uso del sitio web www.financenova.ai y de la
                  plataforma SaaS de Financenova para asesoramiento financiero, análisis operativo y automatización de
                  procesos en banca privada y gestión patrimonial.
                </p>
                <p className="mt-2">
                  El acceso y uso del sitio web implica la aceptación plena y sin reservas de estos términos en la versión
                  publicada en el momento de acceder.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  3. Servicios Ofrecidos
                </h2>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  3.1 Plataforma SaaS
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Acceso bajo licencia a la plataforma Financenova en modalidad software como servicio (SaaS).</li>
                  <li>Automatización de procesos de asesoramiento y operativa comercial.</li>
                  <li>Paneles de seguimiento, métricas de actividad y soporte a la toma de decisiones.</li>
                  <li>Gestión de usuarios, roles y permisos para equipos profesionales.</li>
                </ul>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  3.2 Servicios Profesionales Complementarios
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Implantación y configuración inicial de la plataforma.</li>
                  <li>Integraciones con sistemas de terceros y fuentes de datos autorizadas.</li>
                  <li>Formación funcional y acompañamiento de adopción.</li>
                  <li>Soporte técnico y evolutivo conforme al plan contratado.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  4. Condiciones de Uso del Sitio Web y de la Plataforma
                </h2>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  4.1 Uso Permitido
                </h3>
                <p className="mt-2">El usuario se compromete a utilizar los servicios de manera lícita y conforme a:</p>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>La legislación española y europea aplicable.</li>
                  <li>Estos términos de servicio y, en su caso, el contrato suscrito.</li>
                  <li>La buena fe y el respeto a derechos de terceros.</li>
                  <li>Las medidas de seguridad y acceso establecidas por Financenova.</li>
                </ul>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  4.2 Usos Prohibidos
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Realizar actividades ilícitas o contrarias a la buena fe.</li>
                  <li>Intentar acceder a áreas restringidas o cuentas de terceros.</li>
                  <li>Introducir malware, scripts maliciosos o mecanismos de denegación de servicio.</li>
                  <li>Copiar, distribuir o explotar contenidos sin autorización expresa.</li>
                  <li>Realizar ingeniería inversa, descompilación o extracción no autorizada de la plataforma.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  5. Propiedad Intelectual
                </h2>
                <p className="mt-3">
                  Todos los contenidos del sitio web y de la plataforma (textos, diseños, marcas, software, código,
                  documentación y elementos gráficos) son titularidad de Financenova o se utilizan bajo licencia.
                </p>
                <p className="mt-2">
                  Queda prohibida su reproducción, distribución, comunicación pública, transformación o uso no autorizado,
                  salvo consentimiento previo y por escrito.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  6. Contratación de Servicios
                </h2>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  6.1 Proceso
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Solicitud inicial a través del formulario de contacto o por correo electrónico.</li>
                  <li>Evaluación de necesidades y definición del plan de servicio.</li>
                  <li>Presentación de propuesta comercial y condiciones de licencia SaaS.</li>
                  <li>Activación del servicio tras aceptación contractual.</li>
                </ul>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  6.2 Condiciones Específicas
                </h3>
                <p className="mt-2">Cada cliente se regirá por su acuerdo específico, que podrá incluir:</p>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Alcance funcional, usuarios autorizados y límites de uso.</li>
                  <li>Niveles de servicio, soporte y disponibilidad aplicables.</li>
                  <li>Condiciones económicas, facturación y renovación.</li>
                  <li>Responsabilidades de cada parte y medidas de seguridad.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  7. Responsabilidades y Limitaciones
                </h2>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  7.1 Disponibilidad del Servicio
                </h3>
                <p className="mt-2">
                  Financenova realiza esfuerzos razonables para mantener la disponibilidad del sitio web y la plataforma,
                  sin garantizar funcionamiento ininterrumpido ni ausencia total de incidencias.
                </p>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  7.2 Limitación de Responsabilidad
                </h3>
                <p className="mt-2">Financenova no será responsable por daños derivados de:</p>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Interrupciones temporales del servicio por mantenimiento o causas externas.</li>
                  <li>Errores o fallos en redes y comunicaciones ajenas a su control razonable.</li>
                  <li>Uso indebido de credenciales o del servicio por parte del usuario o terceros.</li>
                  <li>Contenidos o servicios de sitios web externos enlazados desde la plataforma.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  8. Protección de Datos
                </h2>
                <p className="mt-3">
                  El tratamiento de datos personales se regirá por nuestra <a href="/privacidad" className="underline">Política de Privacidad</a>,
                  que forma parte integrante de estos términos.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  9. Modificaciones
                </h2>
                <p className="mt-3">
                  Financenova se reserva el derecho de modificar estos términos en cualquier momento. Las modificaciones
                  serán efectivas desde su publicación en el sitio web.
                </p>
                <p className="mt-2">
                  Se recomienda revisar periódicamente estos términos para estar al corriente de posibles cambios.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  10. Resolución de Conflictos
                </h2>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  10.1 Ley Aplicable
                </h3>
                <p className="mt-2">Estos términos se rigen por la legislación española.</p>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  10.2 Jurisdicción
                </h3>
                <p className="mt-2">
                  Para la resolución de controversias, las partes se someten a los juzgados y tribunales de A Coruña,
                  renunciando expresamente a cualquier otro fuero que pudiera corresponderles.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  11. Contacto
                </h2>
                <p className="mt-3">Para cualquier consulta relacionada con estos términos, puede contactar con nosotros en:</p>
                <p className="mt-2">
                  Email: <a href="mailto:info@financenova.ai" className="underline">info@financenova.ai</a>
                </p>
                <p>Dirección: Av. Porto da Coruña 3, 15003 A Coruña, España</p>
              </section>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import Footer from "@/components/sections/footer";
import Navbar from "@/components/sections/navbar";
import Link from "next/link";

export default function PoliticaCookiesPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--fn-bg)", color: "var(--fn-text)" }}>
      <Navbar />

      <main className="px-6 pt-36 pb-24 lg:px-8">
        <section className="mx-auto max-w-[980px]">
          <div className="rounded-2xl p-6 md:p-10" style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-border)" }}>
            <h1 className="text-[34px] font-semibold tracking-[-0.02em] md:text-[44px]">Política de Cookies</h1>
            <p className="mt-2 text-[14px]" style={{ color: "var(--fn-text-muted)" }}>
              Última actualización: Marzo 2026
            </p>

            <div className="mt-8 space-y-8 text-[15px] leading-7" style={{ color: "var(--fn-text-muted)" }}>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  1. ¿Qué son las cookies?
                </h2>
                <p className="mt-3">
                  Las cookies son pequeños archivos de texto que se almacenan en su dispositivo cuando visita un sitio web. Permiten que el sitio recuerde sus preferencias, mejore su experiencia de navegación y recopile información estadística de uso.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  2. Cookies que utilizamos
                </h2>

                <h3 className="mt-5 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  2.1 Cookies técnicas o estrictamente necesarias
                </h3>
                <p className="mt-2">
                  Son imprescindibles para el correcto funcionamiento del sitio web. No requieren su consentimiento según la normativa aplicable (LSSI y RGPD).
                </p>
                <div className="mt-3 overflow-x-auto rounded-xl" style={{ border: "1px solid var(--fn-border)" }}>
                  <table className="w-full text-[13px]">
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--fn-border)", background: "var(--fn-bg-alt)" }}>
                        <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--fn-text)" }}>Nombre</th>
                        <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--fn-text)" }}>Finalidad</th>
                        <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--fn-text)" }}>Duración</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: "1px solid var(--fn-border)" }}>
                        <td className="px-4 py-3 font-mono">__session</td>
                        <td className="px-4 py-3">Mantener la sesión del usuario activa</td>
                        <td className="px-4 py-3">Sesión</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-mono">cookie_consent</td>
                        <td className="px-4 py-3">Recordar las preferencias de cookies del usuario</td>
                        <td className="px-4 py-3">12 meses</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                  <h3 className="mt-6 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                    2.2 Cookies analíticas (requieren consentimiento)
                  </h3>
                  <p className="mt-2">
                    Nos permiten conocer cómo los usuarios interactúan con el sitio web para mejorar su funcionamiento. Solo se activan si usted ha dado su consentimiento.
                  </p>
                  <div className="mt-3 overflow-x-auto rounded-xl" style={{ border: "1px solid var(--fn-border)" }}>
                    <table className="w-full text-[13px]">
                      <thead>
                        <tr style={{ borderBottom: "1px solid var(--fn-border)", background: "var(--fn-bg-alt)" }}>
                          <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--fn-text)" }}>Nombre</th>
                          <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--fn-text)" }}>Proveedor</th>
                          <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--fn-text)" }}>Finalidad</th>
                          <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--fn-text)" }}>Duración</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: "1px solid var(--fn-border)" }}>
                          <td className="px-4 py-3 font-mono">_ga</td>
                          <td className="px-4 py-3">Google Analytics</td>
                          <td className="px-4 py-3">Distinguir usuarios únicos</td>
                          <td className="px-4 py-3">2 años</td>
                        </tr>
                        <tr style={{ borderBottom: "1px solid var(--fn-border)" }}>
                          <td className="px-4 py-3 font-mono">_ga_*</td>
                          <td className="px-4 py-3">Google Analytics</td>
                          <td className="px-4 py-3">Mantener el estado de la sesión</td>
                          <td className="px-4 py-3">2 años</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-mono">_gid</td>
                          <td className="px-4 py-3">Google Analytics</td>
                          <td className="px-4 py-3">Distinguir usuarios por sesión</td>
                          <td className="px-4 py-3">24 horas</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="mt-6 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                    2.3 Cookies de terceros (requieren consentimiento)
                  </h3>
                  <p className="mt-2">
                    Provienen de servicios externos integrados en el sitio (formularios de contacto, envío de correo). Pueden transferir datos a servidores fuera del Espacio Económico Europeo.
                  </p>
                  <div className="mt-3 overflow-x-auto rounded-xl" style={{ border: "1px solid var(--fn-border)" }}>
                    <table className="w-full text-[13px]">
                      <thead>
                        <tr style={{ borderBottom: "1px solid var(--fn-border)", background: "var(--fn-bg-alt)" }}>
                          <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--fn-text)" }}>Servicio</th>
                          <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--fn-text)" }}>Proveedor</th>
                          <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--fn-text)" }}>Finalidad</th>
                          <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--fn-text)" }}>Duración</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="px-4 py-3 font-mono">Formulario de contacto</td>
                          <td className="px-4 py-3">Resend Inc. (EE.UU.)</td>
                          <td className="px-4 py-3">Envío y gestión de correos electrónicos del formulario</td>
                          <td className="px-4 py-3">Sesión</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  3. Base legal
                </h2>
                <ul className="mt-3 list-disc space-y-1 pl-6">
                    <li><strong style={{ color: "var(--fn-text)" }}>Cookies técnicas:</strong> Interés legítimo y necesidad para la prestación del servicio (art. 22.2 LSSI). No requieren consentimiento.</li>
                    <li><strong style={{ color: "var(--fn-text)" }}>Cookies analíticas:</strong> Consentimiento expreso del usuario (art. 6.1.a RGPD).</li>
                    <li><strong style={{ color: "var(--fn-text)" }}>Cookies de terceros:</strong> Consentimiento expreso del usuario (art. 6.1.a RGPD). Los proveedores externos actúan como encargados del tratamiento bajo acuerdos de procesamiento de datos.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  4. Cómo gestionar o desactivar las cookies
                </h2>
                <p className="mt-3">
                  Puede gestionar sus preferencias de cookies en cualquier momento a través del banner que aparece al visitar el sitio por primera vez. Además, puede configurar su navegador para bloquear o eliminar cookies:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-6">
                  <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Google Chrome</a></li>
                  <li><a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Mozilla Firefox</a></li>
                  <li><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Safari</a></li>
                  <li><a href="https://support.microsoft.com/es-es/windows/eliminar-y-administrar-cookies-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Microsoft Edge</a></li>
                </ul>
                <p className="mt-3">
                  Tenga en cuenta que deshabilitar ciertas cookies puede afectar al funcionamiento del sitio web.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  5. Transferencias internacionales
                </h2>
                <p className="mt-3">
                  Google Analytics puede transferir datos a servidores ubicados fuera del Espacio Económico Europeo. Google garantiza el cumplimiento de las normativas de protección de datos mediante cláusulas contractuales tipo aprobadas por la Comisión Europea.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  6. Actualizaciones de esta política
                </h2>
                <p className="mt-3">
                  Podemos actualizar esta Política de Cookies cuando sea necesario para reflejar cambios en las cookies que utilizamos o por otros motivos operativos, legales o normativos. Le recomendamos que revise esta página periódicamente.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  7. Más información
                </h2>
                <p className="mt-3">
                  Para cualquier consulta sobre esta Política de Cookies, puede contactarnos en{" "}
                  <a href="mailto:info@financenova.ai" className="underline hover:opacity-80">info@financenova.ai</a>.
                </p>
                <p className="mt-2">
                  Consulte también nuestra{" "}
                  <Link href="/privacidad" className="underline hover:opacity-80">Política de Privacidad</Link>{" "}
                  y nuestro{" "}
                  <Link href="/aviso-legal" className="underline hover:opacity-80">Aviso Legal</Link>.
                </p>
              </section>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

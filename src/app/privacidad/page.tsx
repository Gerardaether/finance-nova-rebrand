import Footer from "@/components/sections/footer";
import Navbar from "@/components/sections/navbar";

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--fn-bg)", color: "var(--fn-text)" }}>
      <Navbar />

      <main className="px-6 pt-36 pb-24 lg:px-8">
        <section className="mx-auto max-w-[980px]">
          <div className="rounded-2xl p-6 md:p-10" style={{ background: "var(--fn-surface)", border: "1px solid var(--fn-border)" }}>
            <h1 className="text-[34px] font-semibold tracking-[-0.02em] md:text-[44px]">Política de Privacidad</h1>
            <p className="mt-2 text-[14px]" style={{ color: "var(--fn-text-muted)" }}>
              Última actualización: Marzo 2026
            </p>

            <div className="mt-8 space-y-8 text-[15px] leading-7" style={{ color: "var(--fn-text-muted)" }}>
              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  1. Identificación del Responsable
                </h2>
                <p className="mt-3">
                  Financenova Solutions SL (en adelante &quot;Financenova&quot;, &quot;nosotros&quot; o &quot;la empresa&quot;), con domicilio social en Av. Porto da Coruña 3, 15003 A Coruña, España, es el responsable del tratamiento de sus datos personales.
                </p>
                <p className="mt-2">
                  Contacto: <a href="mailto:info@aethernova.ai" className="underline">info@aethernova.ai</a>
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  2. Datos que Recopilamos
                </h2>
                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  2.1 Datos proporcionados voluntariamente
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Nombre y apellidos</li>
                  <li>Dirección de correo electrónico</li>
                  <li>Empresa u organización</li>
                  <li>Cargo o posición</li>
                  <li>Número de teléfono (opcional)</li>
                  <li>Mensaje o consulta</li>
                </ul>

                <h3 className="mt-4 text-[16px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  2.2 Datos recopilados automáticamente
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Dirección IP</li>
                  <li>Tipo de navegador y versión</li>
                  <li>Páginas visitadas y tiempo de permanencia</li>
                  <li>Fuente de referencia</li>
                  <li>Dispositivo y sistema operativo</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  3. Finalidades del Tratamiento
                </h2>
                <ul className="mt-3 list-disc space-y-1 pl-6">
                  <li>Gestión de consultas: Responder a sus solicitudes de información sobre nuestros servicios</li>
                  <li>Comunicación comercial: Envío de información sobre productos y servicios de interés</li>
                  <li>Análisis y mejora: Mediante Google Analytics para optimizar nuestra web</li>
                  <li>Marketing digital: A través de Google Ads y otras plataformas publicitarias</li>
                  <li>Cumplimiento legal: Conservación por obligaciones fiscales y mercantiles</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  4. Base Legal
                </h2>
                <ul className="mt-3 list-disc space-y-1 pl-6">
                  <li>Consentimiento: Para comunicaciones comerciales y uso de cookies no esenciales</li>
                  <li>Interés legítimo: Para análisis de tráfico web y mejora de servicios</li>
                  <li>Ejecución contractual: Para la prestación de servicios solicitados</li>
                  <li>Cumplimiento legal: Para obligaciones fiscales y mercantiles</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  5. Conservación de Datos
                </h2>
                <ul className="mt-3 list-disc space-y-1 pl-6">
                  <li>Consultas comerciales: 3 años desde el último contacto</li>
                  <li>Datos de analytics: 26 meses (configuración de Google Analytics)</li>
                  <li>Obligaciones legales: 6 años según normativa fiscal española</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  6. Destinatarios de los Datos
                </h2>
                <p className="mt-3">Sus datos pueden ser comunicados a:</p>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Google Analytics: Para análisis de tráfico web</li>
                  <li>Google Ads: Para campañas publicitarias dirigidas</li>
                  <li>Proveedores de hosting: Para el alojamiento de nuestra web</li>
                  <li>Servicios de email marketing: Para el envío de comunicaciones</li>
                  <li>Autoridades competentes: Cuando sea legalmente requerido</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  7. Transferencias Internacionales
                </h2>
                <p className="mt-3">
                  Algunos de nuestros proveedores (como Google) pueden transferir datos fuera del Espacio Económico Europeo. Estas transferencias se realizan con las garantías adecuadas establecidas por la normativa europea de protección de datos.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  8. Sus Derechos
                </h2>
                <p className="mt-3">Conforme al RGPD, usted tiene derecho a:</p>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Acceso: Conocer qué datos tenemos sobre usted</li>
                  <li>Rectificación: Corregir datos inexactos o incompletos</li>
                  <li>Supresión: Solicitar la eliminación de sus datos</li>
                  <li>Limitación: Restringir el tratamiento en ciertos casos</li>
                  <li>Portabilidad: Recibir sus datos en formato estructurado</li>
                  <li>Oposición: Oponerse al tratamiento por interés legítimo</li>
                  <li>Retirada del consentimiento: En cualquier momento</li>
                </ul>
                <p className="mt-2">
                  Para ejercer estos derechos, contacte con nosotros en: <a href="mailto:info@financenova.ai" className="underline">info@financenova.ai</a>
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  9. Cookies
                </h2>
                <p className="mt-3">
                  Utilizamos cookies y tecnologías similares para mejorar su experiencia de navegación. Para más información, consulte nuestra Política de Cookies.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  10. Seguridad
                </h2>
                <p className="mt-3">
                  Implementamos medidas técnicas y organizativas apropiadas para proteger sus datos personales contra el acceso no autorizado, la alteración, divulgación o destrucción.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  11. Reclamaciones
                </h2>
                <p className="mt-3">
                  Si considera que el tratamiento de sus datos vulnera la normativa de protección de datos, puede presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD).
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  12. Modificaciones
                </h2>
                <p className="mt-3">
                  Esta política puede ser actualizada periódicamente. La fecha de última modificación aparecerá al final del documento.
                </p>
              </section>

              <section>
                <h2 className="text-[20px] font-semibold" style={{ color: "var(--fn-text)" }}>
                  ¿Tiene preguntas?
                </h2>
                <p className="mt-3">Si tiene alguna duda sobre esta Política de Privacidad, puede contactarnos:</p>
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

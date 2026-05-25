const PLATAFORMA_HTML = `
<section class="hero">
  <div class="container">
    <div class="hero-grid solo">
      <div>
        <span class="eyebrow">Plataforma</span>
        <h1>Cómo funciona Financenova <span class="gold-line">por dentro.</span></h1>
        <p class="lead">Arquitectura, módulos, integración y despliegue. Una vista técnica de la capa de IA agéntica que vive dentro del perímetro de su entidad. Pensada para CIO, Head of IT y responsables de arquitectura.</p>
        <div class="hero-ctas">
          <a href="/#contacto" class="btn-primary">Hablar con el equipo técnico</a>
          <a href="/" class="btn-ghost-dark">Ver propuesta de valor</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="agentnova-flow">
  <div class="container">
    <span class="section-eyebrow">El sistema en acción</span>
    <h2 class="section-title">A las 7:02, mientras el equipo duerme, Agentnova ya está trabajando.</h2>
    <p class="section-lead">El sistema de agentes vigila carteras y mercados 24 horas. Cuando algo ocurre, prepara la respuesta antes de que el asesor se siente delante del ordenador.</p>

    <div class="flow">
      <div class="flow-step">
        <div class="flow-step-num">PASO 1</div>
        <h5>Detecta</h5>
        <p>El BCE publica decisión de tipos a las 06:45. Agentnova identifica las 84 carteras de la entidad con exposición significativa a renta fija europea.</p>
        <div class="flow-step-time">06:46</div>
      </div>
      <div class="flow-step">
        <div class="flow-step-num">PASO 2</div>
        <h5>Razona</h5>
        <p>Analiza el impacto cliente por cliente. Cruza con perfiles MiFID, restricciones individuales, mandatos y conversaciones previas registradas en CRM.</p>
        <div class="flow-step-time">06:51</div>
      </div>
      <div class="flow-step active">
        <div class="flow-step-num">PASO 3</div>
        <h5>Prioriza</h5>
        <p>Ordena clientes por urgencia y oportunidad. Para cada asesor de la red, genera el ranking del día y prepara briefs personalizados con fuentes citadas.</p>
        <div class="flow-step-time">06:58</div>
      </div>
      <div class="flow-step">
        <div class="flow-step-num">PASO 4</div>
        <h5>Entrega</h5>
        <p>A las 7:02, la asesora abre Financenova. Tiene su lista del día, sus briefs y sus alertas. Listo para actuar, no para preparar.</p>
        <div class="flow-step-time">07:02</div>
      </div>
    </div>
  </div>
</section>

<section class="section-alt" id="modulos">
  <div class="container">
    <span class="section-eyebrow">Componentes</span>
    <h2 class="section-title">Tres módulos. Una sola capa.</h2>
    <p class="section-lead">Financenova se despliega como una plataforma modular. La entidad activa lo que necesita y escala el resto progresivamente. Agentnova vive transversalmente dentro de los tres.</p>

    <div class="modules-grid">
      <div class="module-card">
        <div class="module-tag">Core</div>
        <h3>El sistema nervioso del asesor</h3>
        <p>Unifica la información del cliente desde las fuentes existentes y entrega al asesor un entorno operativo único.</p>
        <ul class="module-features">
          <li>Vista 360 del cliente unificada</li>
          <li>Integración read only vía REST + OAuth 2.0</li>
          <li>Reporting narrativo automatizado</li>
          <li>Centro del asesor y priorización diaria</li>
          <li>Trazabilidad completa de cada interacción</li>
        </ul>
      </div>

      <div class="module-card featured">
        <div class="module-tag">Agentnova</div>
        <h3>El asesor más rápido tiene IA detrás</h3>
        <p>El sistema de agentes especializados que vive dentro de Financenova. Vigila carteras 24 horas, prepara briefs y prioriza el día.</p>
        <ul class="module-features">
          <li>Agentes especializados por tarea (brief, alertas, oportunidades)</li>
          <li>Cero alucinación, cada dato con fuente</li>
          <li>Razonamiento explicable y auditable</li>
          <li>Vigilancia continua de carteras y mercado</li>
          <li>Razonamiento transversal a las políticas internas</li>
        </ul>
      </div>

      <div class="module-card">
        <div class="module-tag">ESG</div>
        <h3>Sostenibilidad sin fricción</h3>
        <p>Módulo dedicado a integrar criterios ESG en la operativa diaria del asesor patrimonial, alineado con SFDR y MiFID II.</p>
        <ul class="module-features">
          <li>Scoring ESG por posición y cartera</li>
          <li>Cumplimiento SFDR y MiFID II Sustainability</li>
          <li>Recolección de preferencias de sostenibilidad</li>
          <li>Reporting ESG generable a un clic</li>
          <li>Cruce de mandato del cliente con universo ESG</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section id="movil">
  <div class="container">
    <span class="section-eyebrow">Movilidad sin fricción</span>
    <h2 class="section-title">Agentnova también en el bolsillo del asesor.</h2>
    <p class="section-lead">El asesor patrimonial no vive sentado en una oficina. Está en reuniones fuera, en desplazamientos, entre llamadas. Agentnova le acompaña con notificaciones inteligentes, briefs consultables y propuestas firmables desde el móvil con plena trazabilidad.</p>

    <div class="mobile-showcase">
      <div class="mobile-features">
        <div class="mobile-feat">
          <div class="mobile-feat-icon">◔</div>
          <div>
            <h4>Notificaciones que importan, no spam</h4>
            <p>Push inteligente solo cuando hay algo que requiere atención del asesor. Cada alerta lleva contexto, no solo titular.</p>
          </div>
        </div>
        <div class="mobile-feat">
          <div class="mobile-feat-icon">◕</div>
          <div>
            <h4>Brief de cliente en 5 segundos</h4>
            <p>Antes de entrar a una reunión imprevista, el asesor consulta el brief del cliente con todo el contexto necesario.</p>
          </div>
        </div>
        <div class="mobile-feat">
          <div class="mobile-feat-icon">◓</div>
          <div>
            <h4>Propuestas firmables con trazabilidad</h4>
            <p>Aprobación remota de propuestas generadas por Agentnova. Cada acción queda registrada con evidencia auditable bajo MiFID II.</p>
          </div>
        </div>
        <div class="mobile-feat">
          <div class="mobile-feat-icon">◒</div>
          <div>
            <h4>Mismo perímetro de seguridad</h4>
            <p>La app móvil opera dentro de la misma arquitectura segura que el escritorio. Cifrado end to end, autenticación reforzada y auditoría continua.</p>
          </div>
        </div>
      </div>

      <div class="phone-frame">
        <div class="phone-notch"></div>
        <div class="phone-screen">
          <div class="phone-statusbar">
            <span>9:41</span>
            <span>5G</span>
          </div>
          <div class="phone-app">
            <div class="phone-app-header">
              <div class="phone-logo">Finance<span>nova</span></div>
              <div style="font-size: 11px; color: var(--fn-text-mute);">Hoy</div>
            </div>
            <div class="phone-notif">
              <div class="phone-notif-time">Alerta 06:58 · Agentnova</div>
              <div class="phone-notif-title">Carlos Martínez · Desviación detectada</div>
              <div class="phone-notif-body">Renta variable europea +8,3 p.p. sobre objetivo. Brief listo para la reunión de las 10:30.</div>
            </div>
            <div class="phone-section">Prioridades hoy</div>
            <div class="phone-card">
              <div class="phone-card-head">
                <div class="phone-card-avatar">CM</div>
                <div>
                  <div class="phone-card-name">Carlos Martínez</div>
                  <div class="phone-card-meta">10:30 · 2,4 M€</div>
                </div>
                <span class="phone-tag tag-amber">Brief</span>
              </div>
              <div class="phone-card-body">Rebalanceo propuesto. Oportunidad de private equity tras nueva elegibilidad.</div>
              <div class="phone-actions">
                <div class="phone-action">Ver brief</div>
                <div class="phone-action primary">Llamar</div>
              </div>
            </div>
            <div class="phone-card">
              <div class="phone-card-head">
                <div class="phone-card-avatar">AG</div>
                <div>
                  <div class="phone-card-name">Ana García</div>
                  <div class="phone-card-meta">12:00 · 1,8 M€</div>
                </div>
                <span class="phone-tag tag-green">Op.</span>
              </div>
              <div class="phone-card-body">Liquidez detectada en cuenta corriente. Propuesta lista.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section-alt" id="seguridad">
  <div class="container">
    <span class="section-eyebrow">Seguridad y cumplimiento</span>
    <h2 class="section-title">La soberanía del dato no se negocia. Por eso operamos dentro de su perímetro.</h2>
    <p class="section-lead">Arquitectura, integración, encriptación y compliance pensados para una entidad financiera europea. Los datos sensibles nunca salen del entorno controlado por su institución.</p>
    <div class="security-grid">
      <div class="sec-card">
        <div class="sec-icon">◇</div>
        <h4>SaaS híbrido privado</h4>
        <p>Despliegue en nube privada o VPC dedicada. Alta disponibilidad dentro de su perímetro.</p>
      </div>
      <div class="sec-card">
        <div class="sec-icon">◯</div>
        <h4>Integración read only</h4>
        <p>APIs REST con OAuth 2.0. Sin escritura sobre el core ni sistemas críticos.</p>
      </div>
      <div class="sec-card">
        <div class="sec-icon">◊</div>
        <h4>Cifrado end to end</h4>
        <p>Datos cifrados en reposo y en tránsito. Modelo de roles granular. Auditoría continua.</p>
      </div>
      <div class="sec-card">
        <div class="sec-icon">△</div>
        <h4>Cumplimiento nativo</h4>
        <p>MiFID II, DORA y GDPR integrados. ISO 27001 como marco. Trazabilidad de cada recomendación.</p>
      </div>
    </div>
  </div>
</section>

<section id="despliegue">
  <div class="container">
    <span class="section-eyebrow">Modelo de despliegue</span>
    <h2 class="section-title">Sin reemplazar nada. Sin parar nada. Empezamos pequeño y escalamos.</h2>
    <p class="section-lead">Nuestro modelo de incorporación está pensado para entidades financieras europeas reales: bajo riesgo operativo, validación temprana del valor y escalado por olas según resultados medidos.</p>
    <div class="phases">
      <div class="phase">
        <div class="phase-tag">FASE 1</div>
        <h4>POC en modo solo lectura</h4>
        <p>Piloto acotado de 3 a 6 meses con un grupo inicial de 10 a 20 asesores. Conexión a sus fuentes sin tocar el core. Métricas medidas semana a semana.</p>
      </div>
      <div class="phase">
        <div class="phase-tag">FASE 2</div>
        <h4>Despliegue</h4>
        <p>Extensión a la red de asesoramiento patrimonial. Integración de módulos adicionales según roadmap pactado: ESG, reporting institucional, agentes especializados.</p>
      </div>
      <div class="phase">
        <div class="phase-tag">FASE 3</div>
        <h4>Escalado e impacto medido</h4>
        <p>Adopción completa con métricas reportadas a dirección. SLA bancario y account team dedicado.</p>
      </div>
    </div>
  </div>
</section>

<section class="cta-section" id="contacto">
  <div class="container">
    <h2>Hablemos de cómo se vería Financenova dentro de su entidad.</h2>
    <p>Una primera conversación de 30 minutos con nuestro equipo es suficiente para entender el encaje y discutir un POC remunerado adaptado a su realidad.</p>
    <a href="mailto:info@financenova.ai" class="btn-primary">Solicitar reunión con el equipo</a>
    <div class="cta-microcopy">Atendemos personalmente cada solicitud. La primera conversación es con el equipo fundador.</div>
  </div>
</section>
`;

export function MockupPlataforma() {
  return <div dangerouslySetInnerHTML={{ __html: PLATAFORMA_HTML }} />;
}

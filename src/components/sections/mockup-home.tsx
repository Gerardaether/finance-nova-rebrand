const HOME_HTML = `
<section class="hero">
  <div class="container">
    <div class="hero-grid">
      <div>
        <span class="eyebrow">Private Banking · Wealth Management · Banca patrimonial institucional</span>
        <h1>La capa de IA agéntica para la <span class="gold-line">gestión patrimonial de la banca europea.</span></h1>
        <p class="lead">Financenova se sitúa entre el core bancario y el asesor patrimonial. Unifica la información del cliente, automatiza el flujo del asesor y aplica un sistema de agentes de IA con trazabilidad, explicabilidad y cero alucinación. Diseñada desde el primer día para banca privada europea: MiFID II, DORA y GDPR nativos.</p>
        <div class="hero-pills">
          <span class="pill">Contexto 100% del cliente</span>
          <span class="pill">Sistema de agentes IA</span>
          <span class="pill">Integración read only</span>
        </div>
        <div class="hero-ctas">
          <a href="#contacto" class="btn-primary">Solicitar reunión con el equipo</a>
          <a href="/plataforma" class="btn-ghost-dark">Ver la plataforma</a>
        </div>
      </div>

      <div class="dash-preview">
        <div class="dash-topbar">
          <div class="dash-traffic"><span></span><span></span><span></span></div>
          <div class="dash-url">financenova.app / asesor / centro</div>
          <div></div>
        </div>
        <div class="dash-content">
          <div class="dash-alert-pulse">
            <div class="pulse-dot"></div>
            <span>3 alertas activas</span>
          </div>
          <div class="dash-header">
            <div>
              <div class="dash-greeting">Buenos días, María</div>
              <div class="dash-title">Centro del asesor</div>
            </div>
            <div class="dash-date">Mar 19 · 08:42</div>
          </div>
          <div class="dash-metrics">
            <div class="dash-metric">
              <div class="dash-metric-label">A llamar hoy</div>
              <div class="dash-metric-value gold">12</div>
              <div class="dash-metric-sub">Priorizados por IA</div>
            </div>
            <div class="dash-metric">
              <div class="dash-metric-label">Oportunidades</div>
              <div class="dash-metric-value">3</div>
              <div class="dash-metric-sub">Detectadas hoy</div>
            </div>
            <div class="dash-metric">
              <div class="dash-metric-label">Briefs listos</div>
              <div class="dash-metric-value">9</div>
              <div class="dash-metric-sub">De 9 reuniones</div>
            </div>
          </div>
          <div class="dash-section-title">Prioridad de hoy</div>
          <div class="dash-client priority">
            <div class="dash-client-info">
              <div class="dash-avatar">CM</div>
              <div>
                <div class="dash-client-name">Carlos Martínez</div>
                <div class="dash-client-meta">MiFID Moderado · 2,4 M€ · Reunión 10:30</div>
              </div>
            </div>
            <div class="dash-badge badge-alert">Desviación</div>
          </div>
          <div class="dash-client">
            <div class="dash-client-info">
              <div class="dash-avatar">AG</div>
              <div>
                <div class="dash-client-name">Ana García</div>
                <div class="dash-client-meta">MiFID Equilibrado · 1,8 M€ · Liquidez detectada</div>
              </div>
            </div>
            <div class="dash-badge badge-opportunity">Oportunidad</div>
          </div>
          <div class="dash-client">
            <div class="dash-client-info">
              <div class="dash-avatar">LF</div>
              <div>
                <div class="dash-client-name">Luis Fernández</div>
                <div class="dash-client-meta">MiFID Dinámico · 5,1 M€ · Suitability vence</div>
              </div>
            </div>
            <div class="dash-badge badge-review">Revisión</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="problema">
  <div class="container">
    <span class="section-eyebrow">El desafío</span>
    <h2 class="section-title">La banca privada tiene los datos. Lo que no tiene es tiempo ni contexto cuando importa.</h2>
    <p class="section-lead">La información existe, pero está fragmentada entre sistemas legacy, hojas de cálculo y silos por producto. El asesor llega a la reunión con menos contexto del que el cliente espera y dedica más tiempo a preparar que a asesorar.</p>
    <div class="problem-grid">
      <div class="problem-card">
        <div class="problem-num">01</div>
        <h3>Datos fragmentados</h3>
        <p>El asesor trabaja con múltiples sistemas desconectados. Core bancario, CRM, herramientas de carteras, documentación. La visión 360 grados requiere reentrada manual y agregación por hoja de cálculo.</p>
      </div>
      <div class="problem-card">
        <div class="problem-num">02</div>
        <h3>Tiempo operativo desproporcionado</h3>
        <p>Solo el 20% del tiempo del asesor se dedica a reuniones con cliente. El resto va a preparación, reporting, análisis y compliance. Cada hora operativa es una hora perdida para generar negocio.</p>
      </div>
      <div class="problem-card">
        <div class="problem-num">03</div>
        <h3>Regulación que escala</h3>
        <p>MiFID II exige trazabilidad de cada recomendación. DORA, aplicable desde 2025, eleva el listón en resiliencia operativa. GDPR mantiene la presión sobre la soberanía del dato. Los sistemas legacy no fueron diseñados para este combo.</p>
      </div>
    </div>
  </div>
</section>

<section class="section-alt" id="solucion">
  <div class="container">
    <span class="section-eyebrow">La solución</span>
    <h2 class="section-title">Una capa única, entre su core bancario y sus asesores.</h2>
    <p class="section-lead">Financenova se conecta a sus sistemas en modo solo lectura, unifica la información del cliente y entrega al asesor un entorno de trabajo con un sistema de agentes IA dentro. Sin reemplazar nada, sin tocar el core, dentro del perímetro de la entidad.</p>
    <div class="solution-grid">
      <div class="three-layer">
        <div class="three-layer-item">
          <div class="layer-name">Asesor y cliente</div>
          <div class="layer-sub">Vista 360, brief automatizado, propuestas, reporting</div>
        </div>
        <div style="text-align: center; padding: 6px 0; color: var(--fn-gold); font-size: 14px;">↓ ↑</div>
        <div class="three-layer-item mid">
          <div class="layer-name mid-name">Capa Financenova</div>
          <div class="layer-sub">Unificación de datos + Agentnova + Compliance nativo</div>
        </div>
        <div style="text-align: center; padding: 6px 0; color: var(--fn-gold); font-size: 14px;">↓ ↑</div>
        <div class="three-layer-item">
          <div class="layer-name">Core bancario y sistemas existentes</div>
          <div class="layer-sub">Sin alteración. Integración read only.</div>
        </div>
      </div>
      <div class="capabilities-list">
        <div class="cap-item">
          <h4>Vista 360 del cliente</h4>
          <p>Posiciones, productos, documentación, histórico de interacciones y mandato. Toda la información del cliente unificada en una vista accionable para el asesor.</p>
        </div>
        <div class="cap-item">
          <h4>Agentnova, el sistema de agentes IA</h4>
          <p>Agentes especializados que vigilan carteras y mercados, generan briefs antes de cada reunión, priorizan oportunidades comerciales y producen reporting narrativo.</p>
        </div>
        <div class="cap-item">
          <h4>Reporting narrativo automatizado</h4>
          <p>Informes generados al instante, en lenguaje institucional, explicables paso a paso, listos para presentar al cliente o pasar a comité.</p>
        </div>
        <div class="cap-item">
          <h4>Compliance nativo</h4>
          <p>MiFID II, DORA y GDPR integrados desde el diseño. Cada recomendación, interacción y decisión queda registrada con evidencia auditable.</p>
        </div>
        <a href="/plataforma" class="platform-link">Ver cómo se integra y se despliega →</a>
      </div>
    </div>
  </div>
</section>

<section id="producto">
  <div class="container">
    <span class="section-eyebrow">El asesor abre Financenova</span>
    <h2 class="section-title">Esto es lo primero que ve por la mañana.</h2>
    <p class="section-lead">El centro del asesor unifica la actividad diaria: clientes priorizados por IA según urgencia y oportunidad, alertas activas, briefs listos para cada reunión y métricas de compliance. Sin abrir tres herramientas. Sin reentrar datos.</p>

    <div class="dashboard-showcase">
      <div class="ds-topbar">
        <div class="ds-topbar-left">
          <div class="ds-logo-small">Finance<span>nova</span></div>
          <div class="ds-breadcrumb">Centro del asesor / Hoy</div>
        </div>
        <input class="ds-search" placeholder="Buscar cliente, cartera, documento..."/>
        <div class="ds-user">
          <div class="ds-user-avatar">MR</div>
          <span>María Rodríguez</span>
        </div>
      </div>

      <div class="ds-body">
        <aside class="ds-sidebar">
          <div class="ds-nav-section">Asesoramiento</div>
          <div class="ds-nav-item active"><span class="ds-nav-icon">◆</span><span>Centro del asesor</span></div>
          <div class="ds-nav-item"><span class="ds-nav-icon">◐</span><span>Clientes</span><span class="ds-nav-badge">247</span></div>
          <div class="ds-nav-item"><span class="ds-nav-icon">◑</span><span>Carteras</span></div>
          <div class="ds-nav-item"><span class="ds-nav-icon">◇</span><span>Oportunidades</span><span class="ds-nav-badge">3</span></div>
          <div class="ds-nav-section">Agentnova</div>
          <div class="ds-nav-item"><span class="ds-nav-icon">◈</span><span>Conversación</span></div>
          <div class="ds-nav-item"><span class="ds-nav-icon">○</span><span>Briefs</span><span class="ds-nav-badge">9</span></div>
          <div class="ds-nav-item"><span class="ds-nav-icon">●</span><span>Alertas</span></div>
          <div class="ds-nav-section">Reporting</div>
          <div class="ds-nav-item"><span class="ds-nav-icon">▤</span><span>Informes</span></div>
          <div class="ds-nav-item"><span class="ds-nav-icon">▥</span><span>Compliance</span></div>
        </aside>

        <main class="ds-main">
          <div class="ds-greeting-row">
            <div class="ds-greeting">
              <h2>Buenos días, María</h2>
              <p>9 reuniones hoy. Agentnova ha preparado todos los briefs. 3 oportunidades comerciales detectadas durante la noche.</p>
            </div>
            <div class="ds-quick-actions">
              <button class="ds-action">+ Nueva propuesta</button>
              <button class="ds-action primary">Ver brief reunión 10:30</button>
            </div>
          </div>

          <div class="ds-kpi-row">
            <div class="ds-kpi"><div class="ds-kpi-label">Clientes activos</div><div class="ds-kpi-value">247</div><div class="ds-kpi-sub up">+8 este mes</div></div>
            <div class="ds-kpi"><div class="ds-kpi-label">AUM gestionado</div><div class="ds-kpi-value">€ 198M</div><div class="ds-kpi-sub up">+€ 6,2M este trim.</div></div>
            <div class="ds-kpi"><div class="ds-kpi-label">Oportunidades abiertas</div><div class="ds-kpi-value gold">3</div><div class="ds-kpi-sub">Potencial €1,9M AUM</div></div>
            <div class="ds-kpi"><div class="ds-kpi-label">Compliance score</div><div class="ds-kpi-value">100%</div><div class="ds-kpi-sub">MiFID II · GDPR · DORA</div></div>
          </div>

          <div class="ds-grid-main">
            <div class="ds-panel">
              <div class="ds-panel-head">
                <div class="ds-panel-title">Cartera priorizada hoy · 12 clientes</div>
                <div class="ds-panel-action">Ver todos →</div>
              </div>
              <div class="ds-client-row priority">
                <div class="ds-avatar-sm">CM</div>
                <div><div class="ds-client-name">Carlos Martínez</div><div class="ds-client-detail">MiFID Moderado · Cliente desde 2017</div></div>
                <div><div class="ds-aum">2,4 M€</div><div class="ds-aum-sub">+3,2% YTD</div></div>
                <div class="ds-status"><span class="ds-tag tag-amber">Desviación</span><span class="ds-tag tag-blue">Reunión 10:30</span></div>
                <button class="ds-row-cta">Brief</button>
              </div>
              <div class="ds-client-row">
                <div class="ds-avatar-sm">AG</div>
                <div><div class="ds-client-name">Ana García</div><div class="ds-client-detail">MiFID Equilibrado · Cliente desde 2019</div></div>
                <div><div class="ds-aum">1,8 M€</div><div class="ds-aum-sub">+5,8% YTD</div></div>
                <div class="ds-status"><span class="ds-tag tag-green">Oportunidad</span><span class="ds-tag tag-blue">Reunión 12:00</span></div>
                <button class="ds-row-cta">Brief</button>
              </div>
              <div class="ds-client-row">
                <div class="ds-avatar-sm">LF</div>
                <div><div class="ds-client-name">Luis Fernández</div><div class="ds-client-detail">MiFID Dinámico · Cliente desde 2014</div></div>
                <div><div class="ds-aum">5,1 M€</div><div class="ds-aum-sub">+7,1% YTD</div></div>
                <div class="ds-status"><span class="ds-tag tag-red">Suitability vence</span><span class="ds-tag tag-blue">Reunión 15:00</span></div>
                <button class="ds-row-cta">Brief</button>
              </div>
              <div class="ds-client-row">
                <div class="ds-avatar-sm">MJ</div>
                <div><div class="ds-client-name">María José Vidal</div><div class="ds-client-detail">MiFID Conservador · Cliente desde 2021</div></div>
                <div><div class="ds-aum">980 K€</div><div class="ds-aum-sub">+1,4% YTD</div></div>
                <div class="ds-status"><span class="ds-tag tag-green">Liquidez</span></div>
                <button class="ds-row-cta">Brief</button>
              </div>
              <div class="ds-client-row">
                <div class="ds-avatar-sm">JR</div>
                <div><div class="ds-client-name">Joaquín Ribó</div><div class="ds-client-detail">MiFID Equilibrado · Cliente desde 2020</div></div>
                <div><div class="ds-aum">3,2 M€</div><div class="ds-aum-sub">+4,9% YTD</div></div>
                <div class="ds-status"><span class="ds-tag tag-amber">Rebalanceo</span></div>
                <button class="ds-row-cta">Brief</button>
              </div>
            </div>

            <div class="ds-panel">
              <div class="ds-panel-head">
                <div class="ds-panel-title">Brief reunión 10:30 · Carlos Martínez</div>
                <div class="ds-panel-action">Generado por Agentnova</div>
              </div>
              <div class="ds-brief-content">
                <div class="ds-brief-client">
                  <div class="ds-avatar-sm">CM</div>
                  <div><h4>Carlos Martínez</h4><div class="ds-brief-meta">MiFID Moderado · 2,4 M€ · Última reunión 12/02</div></div>
                </div>
                <div class="ds-brief-section">
                  <div class="ds-brief-label">Contexto</div>
                  <div class="ds-brief-text">Cliente con desviación de 8,3 p.p. respecto a asignación objetivo en renta variable europea, derivada del rally de marzo. <span class="source-tag">FUENTE: CARTERA</span></div>
                </div>
                <div class="ds-brief-section">
                  <div class="ds-brief-label">Hablar de</div>
                  <ul class="ds-brief-list">
                    <li>Rebalanceo propuesto a perfil objetivo. <span class="source-tag">POLÍTICA INV.</span></li>
                    <li>Renta fija corporativa europea como ventana de entrada actual. <span class="source-tag">CIO COMITÉ</span></li>
                    <li>Cliente preguntó por private equity en última reunión. Revisar elegibilidad ahora con AUM ampliado. <span class="source-tag">CRM 12/02</span></li>
                  </ul>
                </div>
                <div class="ds-brief-section">
                  <div class="ds-brief-label">No mencionar</div>
                  <div class="ds-brief-text">Productos estructurados a corto. Cliente manifestó rechazo en sesión anterior. <span class="source-tag">CRM 12/02</span></div>
                </div>
                <button class="ds-brief-button">Abrir brief completo</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>

    <div class="ds-annotation">
      <div>
        <strong>Lo que el asesor no ve, pero está pasando.</strong> Esa cartera priorizada no es un orden alfabético: es Agentnova ranqueando los 247 clientes activos según urgencia, oportunidad detectada y compliance pendiente. El brief de Carlos Martínez se generó a las 7:02 esta mañana. Cada dato lleva su fuente trazable.
      </div>
    </div>
  </div>
</section>

<section class="section-alt" id="agentnova">
  <div class="container">
    <span class="section-eyebrow">Conversación con Agentnova</span>
    <h2 class="section-title">El asesor pregunta. Agentnova responde con contexto, evidencia y cero alucinación.</h2>
    <p class="section-lead">No es un chatbot. Es un sistema de agentes con acceso al contexto completo del cliente, las políticas de inversión de la entidad y el mercado en tiempo real. Cada respuesta cita su fuente.</p>

    <div class="agent-showcase">
      <div class="agent-chat">
        <div class="agent-chat-head">
          <div class="agent-icon">A</div>
          <div><div class="agent-name">Agentnova</div><div class="agent-status">Activo · Contexto cargado: Carlos Martínez</div></div>
        </div>
        <div class="agent-chat-body">
          <div class="msg">
            <div class="msg-avatar user">MR</div>
            <div><div class="msg-time">10:14</div>
              <div class="msg-content">Agentnova, revisa la cartera de Carlos Martínez y prepárame prioridades para la reunión de las 10:30.</div>
            </div>
          </div>
          <div class="msg">
            <div class="msg-avatar agent">A</div>
            <div style="flex: 1;">
              <div class="msg-time">10:14 · 3 segundos</div>
              <div class="msg-content">
                He revisado la cartera de Carlos Martínez (2,4 M€, perfil MiFID Moderado). Tres puntos clave para tu reunión:
                <div class="msg-structured">
                  <div class="msg-structured-title">1. Desviación de asignación</div>
                  <div class="msg-structured-row"><span class="msg-structured-label">Renta variable europea actual</span><span class="msg-structured-value">38,3%</span></div>
                  <div class="msg-structured-row"><span class="msg-structured-label">Objetivo según perfil</span><span class="msg-structured-value">30,0%</span></div>
                  <div class="msg-structured-row"><span class="msg-structured-label">Desviación</span><span class="msg-structured-value" style="color: var(--status-amber);">+8,3 p.p.</span></div>
                </div>
                <div style="margin-top: 12px; font-size: 12px;">Recomendación de rebalanceo disponible, alineada con política de inversión interna. <span class="source-tag">POL.INV V4.2</span></div>
              </div>
            </div>
          </div>
          <div class="msg">
            <div class="msg-avatar user">MR</div>
            <div><div class="msg-time">10:16</div>
              <div class="msg-content">¿Y la elegibilidad para private equity?</div>
            </div>
          </div>
          <div class="msg">
            <div class="msg-avatar agent">A</div>
            <div style="flex: 1;">
              <div class="msg-time">10:16 · 2 segundos</div>
              <div class="msg-content">
                Tras la última aportación (15/01), el cliente alcanza los criterios de elegibilidad de la entidad para fondos de private equity en banca privada.
                <div class="msg-structured">
                  <div class="msg-structured-row"><span class="msg-structured-label">Umbral mínimo entidad</span><span class="msg-structured-value">2,0 M€</span></div>
                  <div class="msg-structured-row"><span class="msg-structured-label">AUM actual cliente</span><span class="msg-structured-value">2,4 M€</span></div>
                  <div class="msg-structured-row"><span class="msg-structured-label">Knowledge test MiFID</span><span class="msg-structured-value" style="color: var(--status-green);">Vigente</span></div>
                </div>
                <div style="margin-top: 12px; font-size: 12px;">El cliente expresó interés en private equity en la reunión de 12/02 (referencia CRM 4471). Puedo preparar dossier comparativo de los 3 fondos de PE disponibles si lo confirmas.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div class="agent-feature">
          <div class="agent-feature-num">1</div>
          <h4>Contexto 100% del cliente, no prompts aislados</h4>
          <p>Cada respuesta usa cartera, histórico, mandato, suitability, conversaciones previas y políticas internas de la entidad. No hay que copiarle al modelo lo que sabe el banco.</p>
        </div>
        <div class="agent-feature">
          <div class="agent-feature-num">2</div>
          <h4>Cita la fuente de cada dato</h4>
          <p>Cada cifra y cada afirmación lleva su origen: política de inversión, CRM, comité, posición real. Si no hay base verificable, no hay respuesta. Cero alucinación tolerada.</p>
        </div>
        <div class="agent-feature">
          <div class="agent-feature-num">3</div>
          <h4>Razonamiento explicable y auditable</h4>
          <p>Cada recomendación se acompaña del razonamiento que llevó a ella. MiFID II y DORA exigen explicabilidad. Agentnova fue diseñado para eso desde el primer commit.</p>
        </div>
        <div class="agent-feature">
          <div class="agent-feature-num">4</div>
          <h4>El asesor decide. Agentnova prepara.</h4>
          <p>Nunca ejecuta operaciones por sí mismo. Prioriza, analiza, propone y documenta. La decisión y la firma siguen siendo del asesor humano.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="roi" id="roi">
  <div class="container">
    <span class="section-eyebrow">Retorno medible y defendible</span>
    <h2 class="section-title">El impacto en una entidad con 1.000 asesores patrimoniales.</h2>
    <p class="section-lead">Cifra construida sobre fuentes públicas y asunciones conservadoras declaradas explícitamente. Validada para banca privada europea de tamaño medio y grande.</p>

    <div class="roi-hero-block">
      <div class="roi-label">ROI anual en régimen</div>
      <div class="roi-number">Entre <span class="gold">25</span> y <span class="gold">35M€</span></div>
      <div class="roi-desc">Capacidad productiva recuperada más crecimiento de AUM por capacidad comercial activada.</div>
    </div>

    <div class="roi-breakdown">
      <div class="roi-card-dark">
        <div class="roi-letter">PALANCA A</div>
        <h4>Capacidad productiva recuperada</h4>
        <div class="roi-amount-dark">~14,5M€ / año</div>
        <p>7 horas semanales recuperadas por asesor mediante automatización de reporting, preparación de reuniones y análisis. Fuente: Morgan Stanley (10 a 15 horas, Reuters 2024) y McKinsey (20 a 30% de ahorro en tareas, 2026).</p>
      </div>
      <div class="roi-card-dark">
        <div class="roi-letter">PALANCA B</div>
        <h4>Crecimiento de AUM por capacidad comercial activada</h4>
        <div class="roi-amount-dark">~20M€ / año recurrente</div>
        <p>5% neto de incremento de AUM derivado del 7 al 15% de capacidad adicional que McKinsey atribuye a la IA aplicada, asumiendo que la mitad se traduce en nuevo negocio neto. Sobre 40.000M€ de AUM al 1,0% de fee.</p>
      </div>
    </div>

    <p class="roi-sources-dark">Cifras construidas sobre informes públicos de Morgan Stanley (Reuters, junio 2024), McKinsey (febrero 2025 y enero 2026) y Capgemini World Wealth Report (2024, 2025). La cifra final para su entidad se modela con sus parámetros reales en la conversación de venta.</p>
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

export function MockupHome() {
  return <div dangerouslySetInnerHTML={{ __html: HOME_HTML }} />;
}

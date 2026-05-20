// src/App.jsx
import KpiStrip       from './components/ui/KpiStrip'
import Lollipop       from './components/charts/Lollipop'
import Waterfall      from './components/charts/Waterfall'
import Stacked100     from './components/charts/Stacked100'
import TreemapChart   from './components/charts/Treemap'
import DotMatrix      from './components/charts/DotMatrix'
import PackedBubbles  from './components/charts/PackedBubbles'
import Nightingale    from './components/charts/Nightingale'
import P1vsP2         from './components/charts/P1vsP2'
import Diverging      from './components/charts/Diverging'
import Timeline       from './components/charts/Timeline'
import ScatterDates   from './components/charts/ScatterDates'
import DataTable      from './components/ui/DataTable'

export default function App() {
  return (
    <>
      {/* Cabecera alineada con TABLEROS/CARGA_ACADEMICA (franja azul + bloque blanco con título) */}
      <header className="app-header">
        <div className="app-header-top">
          <div className="app-header-top-inner">
            <a className="app-brand" href="#" aria-label="Dirección de Operaciones · CUN">
              <span className="app-brand-crop">
                <img
                  className="app-brand-logo-dops"
                  src="/logo-direccion-operaciones.png"
                  alt="Dirección de Operaciones"
                  decoding="async"
                />
              </span>
            </a>
            <div className="app-user" aria-label="Perfil">
              <div className="app-user-avatar" aria-hidden="true">
                <svg className="app-user-avatar-icon" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              <div className="app-user-text">
                <span className="app-user-name">Iron Fuentes</span>
                <span className="app-user-role">Director de Operaciones</span>
              </div>
            </div>
          </div>
        </div>
        <div className="app-header-sub">
          <div className="app-header-sub-inner">
            <div className="app-header-sub-top">
              <h1 className="app-header-title">
                Virtu<span className="app-title-highlight">ali</span>zación Vertical
              </h1>
              <span className="app-source-badge">
                <span className="app-source-dot" aria-hidden="true" />
                Fuente: Base_Virtualizacion_Vertical.xlsx · 207 registros · mayo 2026
              </span>
            </div>
            <p className="app-header-desc">
              Informe ejecutivo — pipeline curricular y producción de Fábrica · Primera y Segunda Parte · 5 escuelas ·
              4 niveles · <strong>64 programas en carrera</strong>, meta alcanzada en{' '}
              <strong>12</strong> (~81% pendiente en el embudo P1)
            </p>
          </div>
        </div>
      </header>

      {/* ── BODY ── */}
      <div className="pg">

        {/* KPIs */}
        <div className="sec-lbl">Indicadores clave</div>
        <KpiStrip />

        {/* Ranking + Embudo */}
        <div className="sec-lbl">Ranking y embudo de avance</div>
        <div className="row c2a">
          <Lollipop />
          <Waterfall />
        </div>

        {/* Composición */}
        <div className="sec-lbl">Composición y distribución del portafolio</div>
        <div className="row c2b">
          <Stacked100 />
          <TreemapChart />
        </div>

        {/* Dot matrix + Bubbles */}
        <div className="sec-lbl">Universo completo — programa a programa y masa crítica por escuela</div>
        <div className="row c2d">
          <DotMatrix />
          <PackedBubbles />
        </div>

        {/* Brechas */}
        <div className="sec-lbl">Brechas críticas: P1 vs P2 y modalidad</div>
        <div className="row c2c">
          <P1vsP2 />
          <Diverging />
        </div>

        {/* Nightingale */}
        <div className="sec-lbl">Rosa de Nightingale — volumen y entrega por escuela</div>
        <div className="row c2c">
          <Nightingale />
          <Diverging />
        </div>

        {/* Análisis temporal */}
        <div className="sec-lbl">Análisis temporal — Fechas de envío currículo y entrega fábrica</div>
        <div className="row c2a">
          <Timeline />
          <ScatterDates />
        </div>

        {/* Tabla */}
        <div className="sec-lbl">Dataset completo — los 207 registros del proceso de virtualización</div>
        <DataTable />

      </div>

      {/* ── FOOTER ── */}
      <div className="ft">
        <span>CUN · Dirección de Operaciones · Fábrica de Contenidos</span>
        <span>Fuente: Base_Virtualizacion_Vertical.xlsx · 207 registros · 64 programas únicos · 5 escuelas</span>
        <span>Corte mayo 2026</span>
      </div>
    </>
  )
}

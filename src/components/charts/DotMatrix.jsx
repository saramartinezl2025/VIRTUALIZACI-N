// src/components/charts/DotMatrix.jsx
import { COLORS, DOT_MATRIX } from '../../data/mockData'

export default function DotMatrix() {
  return (
    <div className="cd">
      <div className="ct">T. Empresarial lidera · Salud e Ingeniería concentran los pendientes de fábrica</div>
      <div className="cs">Cada punto = 1 programa · estado Primera Parte · completos primero</div>
      <div className="legend">
        <span><span className="ld" style={{ background: COLORS.azulMedio, borderRadius: '50%' }}></span>Completo</span>
        <span><span className="ld" style={{ background: COLORS.naranja,   borderRadius: '50%' }}></span>Fábrica pend.</span>
        <span><span className="ld" style={{ background: '#C8C7C2',         borderRadius: '50%' }}></span>Proyectado</span>
      </div>
      {DOT_MATRIX.map(row => {
        const pct = Math.round(row.completo / row.total * 100)
        return (
          <div className="dot-row" key={row.label}>
            <div className="dot-lbl">{row.label}</div>
            <div className="dots">
              {[...Array(row.completo)].map((_, i) => <div key={`c${i}`} className="dot" style={{ background: COLORS.azulMedio }} />)}
              {[...Array(row.fab)].map((_, i)      => <div key={`f${i}`} className="dot" style={{ background: COLORS.naranja   }} />)}
              {[...Array(row.proy)].map((_, i)     => <div key={`p${i}`} className="dot" style={{ background: '#C8C7C2'       }} />)}
            </div>
            <div className="dot-pct">
              <span style={{ color: pct > 25 ? COLORS.azulMedio : pct > 0 ? COLORS.naranja : COLORS.rojo, fontWeight: 600 }}>{pct}%</span>
              {' '}completo · {row.total} prog.
            </div>
          </div>
        )
      })}
    </div>
  )
}

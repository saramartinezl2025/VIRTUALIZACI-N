// src/components/ui/KpiStrip.jsx
import { KPIS } from '../../data/mockData'

export default function KpiStrip() {
  return (
    <div className="kpis">
      {KPIS.map((k) => (
        <div className="kc" key={k.label} style={{ '--ac': k.accent }}>
          <div className="kc-lbl">{k.label}</div>
          <div className="kc-val">{k.value}</div>
          <div className="kc-ctx">{k.ctx}</div>
          <div className="kc-track">
            <div className="kc-fill" style={{ width: `${k.pct}%`, background: k.accent }} />
          </div>
        </div>
      ))}
    </div>
  )
}

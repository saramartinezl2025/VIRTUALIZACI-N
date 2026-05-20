// src/components/charts/Nightingale.jsx
import { useRef, useEffect } from 'react'
import { Chart } from 'chart.js'
import { NIGHTINGALE, COLORS } from '../../data/mockData'

export default function Nightingale() {
  const ref = useRef(null)
  useEffect(() => {
    const n = NIGHTINGALE
    const pal   = [COLORS.azulMedio, COLORS.rojo, COLORS.verde, COLORS.morado, COLORS.terracota]
    const light = pal.map(c => c + '26')
    const canvas = ref.current
    if (!canvas) return
    Chart.getChart(canvas)?.destroy()
    new Chart(canvas, {
      type: 'polarArea',
      data: {
        labels: n.map(x => x.esc),
        datasets: [
          { label: 'Total reg.',         data: n.map(x => x.total), backgroundColor: light,                      borderColor: pal,   borderWidth: 1.5 },
          { label: 'Currículo entregado', data: n.map(x => x.cur),   backgroundColor: pal.map(c => c + 'CC'),   borderColor: pal,   borderWidth: 1   },
          { label: 'Fábrica entregada',   data: n.map(x => x.fab),   backgroundColor: Array(5).fill(COLORS.naranja + 'B3'), borderColor: Array(5).fill(COLORS.naranja), borderWidth: 1 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => {
            const i = ctx.dataIndex, row = n[i]
            return [`Total: ${row.total} reg.`, `Currículo: ${row.cur} (${Math.round(row.cur/row.total*100)}%)`, `Fábrica: ${row.fab} (${Math.round(row.fab/row.total*100)}%)`]
          }}}
        },
        scales: { r: { min: 0, max: 60, ticks: { stepSize: 20, font: { size: 9 }, backdropColor: 'transparent' }, grid: { color: '#E8E6E2' }, pointLabels: { font: { size: 9.5 }, color: '#444440' } } },
      },
    })
    return () => Chart.getChart(canvas)?.destroy()
  }, [])
  return (
    <div className="cd">
      <div className="ct">Cs. Sociales genera el mayor volumen (54 reg.) pero entrega solo el 6% · Salud: 45 reg., 0% fábrica</div>
      <div className="cs">Rosa de Nightingale · radio = total registros · azul = currículo entregado · naranja = fábrica entregada</div>
      <div style={{ position: 'relative', width: '100%', height: 280 }}>
        <canvas ref={ref} />
      </div>
    </div>
  )
}

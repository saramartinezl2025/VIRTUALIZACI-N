// src/components/charts/Diverging.jsx
import { useRef, useEffect } from 'react'
import { Chart } from 'chart.js'
import { DIVERGENTE, COLORS } from '../../data/mockData'

export default function Diverging() {
  const ref = useRef(null)
  useEffect(() => {
    const { labels, values } = DIVERGENTE
    const cols = values.map(v => v >= 0 ? COLORS.azulMedio : COLORS.rojo)
    const plugin = {
      id: 'divlbl',
      afterDatasetsDraw(chart) {
        const { ctx, scales: { x } } = chart
        const zx = x.getPixelForValue(0)
        ctx.save(); ctx.font = '300 9px "Montserrat", sans-serif'; ctx.fillStyle = '#AAAAAA'
        ctx.textAlign = 'center'; ctx.fillText('Media: 70% virtual', zx, chart.chartArea.top - 10); ctx.restore()
        chart.getDatasetMeta(0).data.forEach((bar, i) => {
          const v = values[i], pos = v >= 0
          ctx.save(); ctx.font = '600 10px "Montserrat",sans-serif'; ctx.fillStyle = cols[i]
          ctx.textAlign = pos ? 'left' : 'right'; ctx.textBaseline = 'middle'
          ctx.fillText((v > 0 ? '+' : '') + v + 'pp', pos ? bar.x + 5 : bar.x - 5, bar.y); ctx.restore()
        })
      },
    }
    const canvas = ref.current
    if (!canvas) return
    Chart.getChart(canvas)?.destroy()
    new Chart(canvas, {
      type: 'bar', plugins: [plugin],
      data: { labels, datasets: [{ data: values, backgroundColor: cols, borderWidth: 0, borderRadius: 3, barThickness: 28 }] },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false, animation: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { min: -55, max: 35, grid: { display: false }, border: { display: false }, ticks: { display: false } },
          y: { grid: { display: false }, border: { display: false }, ticks: { font: { size: 10.5 }, color: '#2A2A26' } },
        },
        layout: { padding: { right: 54, left: 4, top: 18 } },
      },
    })
    return () => Chart.getChart(canvas)?.destroy()
  }, [])
  return (
    <div className="cd">
      <div className="ct">Salud fuera de escala: −45pp de la media virtual · la brecha más grande del portafolio</div>
      <div className="cs">Desviación del % virtual vs. media institucional (70%) · derecha = más virtual · izquierda = más híbrida</div>
      <div style={{ position: 'relative', width: '100%', height: 210 }}>
        <canvas ref={ref} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 6, fontSize: 10, color: '#888882' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span className="ld" style={{ background: COLORS.azulMedio }}></span>Más virtual que la media</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span className="ld" style={{ background: COLORS.rojo }}></span>Más híbrida</span>
      </div>
    </div>
  )
}

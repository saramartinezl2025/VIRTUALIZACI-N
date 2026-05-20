// src/components/charts/Timeline.jsx
import { useRef, useEffect } from 'react'
import { Chart } from 'chart.js'
import { TIMELINE, TIMELINE_HOY_IDX, COLORS } from '../../data/mockData'

export default function Timeline() {
  const ref = useRef(null)
  useEffect(() => {
    const tl = TIMELINE
    const plugin = {
      id: 'tlHoy',
      afterDatasetsDraw(chart) {
        const { ctx, scales: { x } } = chart
        const xi = x.getPixelForValue(TIMELINE_HOY_IDX)
        ctx.save()
        ctx.beginPath(); ctx.moveTo(xi, chart.chartArea.top); ctx.lineTo(xi, chart.chartArea.bottom)
        ctx.strokeStyle = COLORS.rojo; ctx.lineWidth = 2; ctx.setLineDash([5, 3]); ctx.stroke()
        ctx.font = '700 9px "Montserrat",sans-serif'; ctx.fillStyle = COLORS.rojo
        ctx.textAlign = 'center'; ctx.fillText('HOY', xi, chart.chartArea.top - 6)
        ctx.restore()
      },
    }
    const canvas = ref.current
    if (!canvas) return
    Chart.getChart(canvas)?.destroy()
    new Chart(canvas, {
      type: 'bar', plugins: [plugin],
      data: {
        labels: tl.map(t => t.mes),
        datasets: [
          { type: 'bar',  label: 'Completo',     data: tl.map(t => t.completo), backgroundColor: COLORS.azulMedio, borderWidth: 0, stack: 's' },
          { type: 'bar',  label: 'Fáb. pend.',   data: tl.map(t => t.fab),      backgroundColor: COLORS.naranja,   borderWidth: 0, stack: 's' },
          { type: 'bar',  label: 'Proyectado',   data: tl.map(t => t.proy),     backgroundColor: '#C8C7C2',        borderWidth: 0, stack: 's' },
          { type: 'line', label: 'Acum. entregados', data: tl.map(t => t.cum),
            borderColor: COLORS.rojo, borderWidth: 2, pointRadius: 3, pointBackgroundColor: COLORS.rojo,
            tension: 0.3, fill: false, yAxisID: 'y2' },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { stacked: true, grid: { display: false }, border: { display: false }, ticks: { font: { size: 9 }, maxRotation: 0, color: '#555550' } },
          y: { stacked: true, min: 0, max: 16, grid: { color: '#F0EFEB' }, border: { display: false }, ticks: { stepSize: 4 } },
          y2: { position: 'right', min: 0, max: 30, grid: { display: false }, border: { display: false }, ticks: { stepSize: 10, color: COLORS.rojo, font: { size: 9 } } },
        },
        layout: { padding: { top: 14 } },
      },
    })
    return () => Chart.getChart(canvas)?.destroy()
  }, [])
  return (
    <div className="cd">
      <div className="ct">La avalancha llega: 89 programas deben enviar currículo entre mar–dic 2026 · HOY solo 15 han entregado</div>
      <div className="cs">Programas por mes de envío de currículo · columnas apiladas · línea = acumulado entregados · rojo = HOY</div>
      <div className="legend">
        <span><span className="ld" style={{ background: COLORS.azulMedio }}></span>Completo</span>
        <span><span className="ld" style={{ background: COLORS.naranja }}></span>Fáb. pend.</span>
        <span><span className="ld" style={{ background: '#C8C7C2' }}></span>Proyectado</span>
        <span><span className="ld" style={{ background: COLORS.rojo, borderRadius: '50%' }}></span>Acumulado</span>
      </div>
      <div style={{ position: 'relative', width: '100%', height: 222 }}>
        <canvas ref={ref} />
      </div>
    </div>
  )
}

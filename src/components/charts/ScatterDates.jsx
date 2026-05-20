// src/components/charts/ScatterDates.jsx
import { useRef, useEffect } from 'react'
import { Chart } from 'chart.js'
import { SCATTER, COLORS, STATE_COLORS } from '../../data/mockData'

export default function ScatterDates() {
  const ref = useRef(null)
  useEffect(() => {
    const pts = [...SCATTER].sort((a, b) => {
      const o = { Proyectado: 0, Fab: 1, Completo: 2 }
      return (o[a.estado] || 0) - (o[b.estado] || 0)
    })
    const stSize = { Completo: 7, Fab: 6, Proyectado: 5 }
    const bgColors = pts.map(p => {
      const c = STATE_COLORS[p.estado] || '#CCC'
      return p.estado === 'Proyectado' ? c + 'B3' : c + 'D9'
    })
    const refPlugin = {
      id: 'refLine',
      afterDatasetsDraw(chart) {
        const { ctx, scales: { x, y } } = chart
        const ms31 = 31 * 24 * 3600 * 1000
        ctx.save()
        ctx.beginPath()
        ctx.moveTo(x.getPixelForValue(x.min), y.getPixelForValue(x.min + ms31))
        ctx.lineTo(x.getPixelForValue(x.max), y.getPixelForValue(x.max + ms31))
        ctx.strokeStyle = 'rgba(27,95,170,0.25)'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]); ctx.stroke()
        ctx.font = '300 9px "Montserrat", sans-serif'; ctx.fillStyle = 'rgba(27,95,170,0.5)'
        ctx.fillText('+31 días (patrón completos)', x.getPixelForValue(x.min) + 8, y.getPixelForValue(x.min + ms31) - 6)
        ctx.restore()
      },
    }
    const canvas = ref.current
    if (!canvas) return
    Chart.getChart(canvas)?.destroy()
    new Chart(canvas, {
      type: 'scatter', plugins: [refPlugin],
      data: {
        datasets: [{
          data: pts.map(p => ({ x: p.x, y: p.y, meta: p })),
          backgroundColor: bgColors,
          pointRadius: pts.map(p => stSize[p.estado]),
          pointHoverRadius: 8,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: {
            title: ctx => ctx[0].raw.meta.prog,
            label: ctx => {
              const m = ctx.raw.meta
              return [m.esc + ' · ' + m.proceso, 'Currículo: ' + m.xl, 'Fábrica: ' + m.yl, m.gap ? 'Gap: ' + m.gap + ' días' : '', 'Estado: ' + m.estado].filter(Boolean)
            },
          }},
        },
        scales: {
          x: { type: 'time', time: { unit: 'month', displayFormats: { month: 'MMM yy' } }, grid: { color: '#F0EFEB' }, border: { display: false }, ticks: { font: { size: 8.5 }, maxTicksLimit: 10 } },
          y: { type: 'time', time: { unit: 'month', displayFormats: { month: 'MMM yy' } }, grid: { color: '#F0EFEB' }, border: { display: false }, ticks: { font: { size: 8.5 }, maxTicksLimit: 8 } },
        },
      },
    })
    return () => Chart.getChart(canvas)?.destroy()
  }, [])
  return (
    <div className="cd">
      <div className="ct">Los completos: siempre 31 días de gap currículo→fábrica · los pendientes se extienden hasta 2027</div>
      <div className="cs">Scatter: fecha envío currículo (X) vs. fecha estipulada fábrica (Y) · diagonal = gap 31 días</div>
      <div className="legend">
        <span><span className="ld" style={{ background: COLORS.azulMedio, borderRadius:'50%' }}></span>Completo</span>
        <span><span className="ld" style={{ background: COLORS.naranja,   borderRadius:'50%' }}></span>Fáb. pend.</span>
        <span><span className="ld" style={{ background: '#AAAAAA',         borderRadius:'50%' }}></span>Proyectado</span>
      </div>
      <div style={{ position: 'relative', width: '100%', height: 235 }}>
        <canvas ref={ref} />
      </div>
    </div>
  )
}

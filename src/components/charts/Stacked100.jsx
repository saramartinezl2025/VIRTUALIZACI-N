// src/components/charts/Stacked100.jsx
import { useRef, useEffect } from 'react'
import { Chart } from 'chart.js'
import { STACKED, COLORS } from '../../data/mockData'

export default function Stacked100() {
  const ref = useRef(null)

  useEffect(() => {
    const { labels, completo, fabrica, proyectado } = STACKED
    const stPlugin = {
      id: 'stlbl',
      afterDatasetsDraw(chart) {
        const { ctx } = chart
        chart.data.datasets.forEach((ds, di) => {
          chart.getDatasetMeta(di).data.forEach((bar, bi) => {
            const v = ds.data[bi]; if (v < 9) return
            const mid = bar.x - (bar.x - bar.base) / 2
            ctx.save(); ctx.font = '500 9px "Montserrat", sans-serif'
            ctx.fillStyle = di === 2 ? '#777772' : '#fff'
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
            ctx.fillText(Math.round(v) + '%', mid, bar.y); ctx.restore()
          })
        })
      },
    }
    const canvas = ref.current
    if (!canvas) return
    Chart.getChart(canvas)?.destroy()
    new Chart(canvas, {
      type: 'bar',
      plugins: [stPlugin],
      data: {
        labels,
        datasets: [
          { label: 'Completo',      data: completo,    backgroundColor: COLORS.azulMedio, borderWidth: 0 },
          { label: 'Fábrica pend.', data: fabrica,     backgroundColor: COLORS.naranja,   borderWidth: 0 },
          { label: 'Proyectado',    data: proyectado,  backgroundColor: '#E2DEDA',         borderWidth: 0 },
        ],
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false, animation: false,
        layout: { padding: { left: 4, right: 4 } },
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.parsed.x}%` } } },
        scales: {
          x: { stacked: true, min: 0, max: 100, grid: { display: false }, border: { display: false }, ticks: { display: false } },
          y: {
            stacked: true,
            grid: { display: false },
            border: { display: false },
            ticks: {
              display: true,
              autoSkip: false,
              font: { size: 11, family: "'Montserrat', sans-serif" },
              color: '#2A2A26',
            },
          },
        },
      },
    })
    return () => Chart.getChart(canvas)?.destroy()
  }, [])

  return (
    <div className="cd">
      <div className="ct">Salud sin un solo programa completo · Ciencias Sociales lleva el 88% en "proyectado"</div>
      <div className="cs">Composición del estado P1 por escuela · ordenado de mayor a menor avance</div>
      <div className="legend">
        <span><span className="ld" style={{ background: COLORS.azulMedio }}></span>Completo</span>
        <span><span className="ld" style={{ background: COLORS.naranja }}></span>Fábrica pend.</span>
        <span><span className="ld" style={{ background: '#E2DEDA' }}></span>Proyectado</span>
      </div>
      <div style={{ position:'relative', width:'100%', height:172 }}>
        <canvas ref={ref} />
      </div>
    </div>
  )
}

// src/components/charts/P1vsP2.jsx
import { useRef, useEffect } from 'react'
import { Chart } from 'chart.js'
import { P1_VS_P2, COLORS } from '../../data/mockData'

export default function P1vsP2() {
  const ref = useRef(null)
  useEffect(() => {
    const { labels, p1, p2 } = P1_VS_P2
    const plugin = {
      id: 'p1lbl',
      afterDatasetsDraw(chart) {
        const { ctx } = chart
        chart.data.datasets.forEach((ds, di) => {
          chart.getDatasetMeta(di).data.forEach((bar, bi) => {
            const v = ds.data[bi]
            if (v === 0) return
            const h = Math.abs(bar.y - bar.base)
            const cx = bar.x
            ctx.save()
            ctx.font = '600 9px "Montserrat",sans-serif'
            ctx.textAlign = 'center'
            if (h >= 14) {
              ctx.fillStyle = di === 0 ? '#fff' : '#0b1c3a'
              ctx.textBaseline = 'middle'
              ctx.fillText(`${v}%`, cx, (bar.y + bar.base) / 2)
            } else {
              ctx.fillStyle = '#0b1c3a'
              ctx.textBaseline = 'bottom'
              ctx.fillText(`${v}%`, cx, bar.y - 2)
            }
            ctx.restore()
          })
        })
      },
    }
    const canvas = ref.current
    if (!canvas) return
    Chart.getChart(canvas)?.destroy()
    new Chart(canvas, {
      type: 'bar', plugins: [plugin],
      data: {
        labels,
        datasets: [
          { label: 'Primera Parte', data: p1, backgroundColor: COLORS.azulMedio, borderWidth: 0, borderRadius: 2 },
          { label: 'Segunda Parte', data: p2, backgroundColor: '#A8C2E0',        borderWidth: 0, borderRadius: 2 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y}% entregado` } } },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { font: { size: 10 } } },
          y: {
            min: 0,
            max: 55,
            grid: { display: false },
            border: { display: false },
            ticks: { display: false },
          },
        },
      },
    })
    return () => Chart.getChart(canvas)?.destroy()
  }, [])
  return (
    <div className="cd">
      <div className="ct">La Segunda Parte casi no existe: Ingeniería y Salud en 0% · solo T. Empresarial supera el 20%</div>
      <div className="cs">% currículo entregado por escuela · Primera vs Segunda Parte</div>
      <div className="legend">
        <span><span className="ld" style={{ background: COLORS.azulMedio }}></span>Primera Parte</span>
        <span><span className="ld" style={{ background: '#A8C2E0' }}></span>Segunda Parte</span>
      </div>
      <div style={{ position: 'relative', width: '100%', height: 190 }}>
        <canvas ref={ref} />
      </div>
    </div>
  )
}

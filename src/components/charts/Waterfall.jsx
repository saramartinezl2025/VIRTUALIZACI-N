// src/components/charts/Waterfall.jsx
import { useRef, useEffect } from 'react'
import { Chart } from 'chart.js'
import { WATERFALL } from '../../data/mockData'

export default function Waterfall() {
  const ref = useRef(null)

  useEffect(() => {
    const { labels, ranges, colors, connectors } = WATERFALL
    const bigLabels = ['+64', '−48', '−4', '12']

    const wfPlugin = {
      id: 'wf',
      afterDatasetsDraw(chart) {
        const { ctx, scales: { y } } = chart
        const meta = chart.getDatasetMeta(0)
        meta.data.forEach((bar, i) => {
          const h = Math.abs(bar.y - bar.base)
          const mid = (bar.y + bar.base) / 2
          if (h > 20) {
            ctx.save(); ctx.font = '700 12px "Montserrat", sans-serif'; ctx.fillStyle = i === 2 ? '#333' : '#fff'
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
            ctx.fillText(bigLabels[i], bar.x, mid); ctx.restore()
          }
          const subs = ['Total\nP1','Sin currículo\n(Proyectados)','Currículo ok,\nFáb. pend.','Completados\nen producción']
          subs[i].split('\n').forEach((l, li) => {
            ctx.save(); ctx.font = '300 9px "Montserrat", sans-serif'; ctx.fillStyle = '#888882'; ctx.textAlign = 'center'
            ctx.fillText(l, bar.x, chart.chartArea.bottom + 13 + li * 10); ctx.restore()
          })
        })
        ctx.save(); ctx.strokeStyle = '#CCC'; ctx.lineWidth = 0.8; ctx.setLineDash([3, 3])
        connectors.forEach((val, i) => {
          const yPx = y.getPixelForValue(val)
          const a = meta.data[i], b = meta.data[i + 1]
          ctx.beginPath(); ctx.moveTo(a.x + a.width / 2, yPx); ctx.lineTo(b.x - b.width / 2, yPx); ctx.stroke()
        })
        ctx.restore()
      },
    }

    const canvas = ref.current
    if (!canvas) return
    Chart.getChart(canvas)?.destroy()
    new Chart(canvas, {
      type: 'bar',
      plugins: [wfPlugin],
      data: { labels, datasets: [{ data: ranges, backgroundColor: colors, borderWidth: 0, borderRadius: 3, barThickness: 58 }] },
      options: {
        responsive: true, maintainAspectRatio: false, animation: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `${Math.abs(ctx.raw[1] - ctx.raw[0])} programas` } } },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { display: false } },
          y: { min: 0, max: 74, grid: { color: '#F0EFEB' }, border: { display: false }, ticks: { stepSize: 16 } },
        },
        layout: { padding: { bottom: 32, top: 6 } },
      },
    })
    return () => Chart.getChart(canvas)?.destroy()
  }, [])

  return (
    <div className="cd">
      <div className="ct">El embudo retiene solo el 19%: de cada 100 programas P1, solo 19 completaron ambas entregas</div>
      <div className="cs">Pipeline Primera Parte · de 64 programas a 12 completos · valores absolutos por etapa</div>
      <div style={{ position:'relative', width:'100%', height:205 }}>
        <canvas ref={ref} />
      </div>
    </div>
  )
}

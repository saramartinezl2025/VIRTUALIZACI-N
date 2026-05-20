// src/components/charts/Lollipop.jsx
import { useRef, useEffect } from 'react'
import { Chart } from 'chart.js'
import { LOLLIPOP, COLORS } from '../../data/mockData'

export default function Lollipop() {
  const ref = useRef(null)
  const inst = useRef(null)

  useEffect(() => {
    const { labels, values, totals, avg } = LOLLIPOP
    const cols = values.map(v => v >= avg ? COLORS.azulMedio : COLORS.rojo)

    const loliPlugin = {
      id: 'loli',
      afterDatasetsDraw(chart) {
        const { ctx, scales: { x, y } } = chart
        const ax = x.getPixelForValue(avg)
        ctx.save()
        ctx.beginPath(); ctx.moveTo(ax, chart.chartArea.top); ctx.lineTo(ax, chart.chartArea.bottom)
        ctx.strokeStyle = COLORS.naranja; ctx.lineWidth = 1.5; ctx.setLineDash([5, 3]); ctx.stroke()
        ctx.restore()
        chart.getDatasetMeta(0).data.forEach((bar, i) => {
          ctx.save()
          ctx.beginPath(); ctx.arc(bar.x, bar.y, 13, 0, Math.PI * 2)
          ctx.fillStyle = cols[i]; ctx.fill()
          ctx.restore()
          ctx.save()
          ctx.font = '600 10px "Montserrat", sans-serif'
          ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
          ctx.fillText(values[i] + '%', bar.x, bar.y)
          ctx.restore()
        })
      },
    }

    const canvas = ref.current
    if (!canvas) return
    Chart.getChart(canvas)?.destroy()
    inst.current = new Chart(canvas, {
      type: 'bar',
      plugins: [loliPlugin],
      data: {
        labels,
        datasets: [{ data: values, backgroundColor: cols, barThickness: 3, borderWidth: 0 }],
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false, animation: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `${ctx.parsed.x}% currículo entregado (${totals[ctx.dataIndex]} prog.)` } } },
        scales: {
          x: { min: 0, max: 60, grid: { display: false }, border: { display: false }, ticks: { display: false } },
          y: { grid: { display: false }, border: { display: false }, ticks: { font: { size: 10.5 }, color: '#2A2A26' } },
        },
        layout: { padding: { right: 8, left: 2 } },
      },
    })
    return () => {
      Chart.getChart(canvas)?.destroy()
      inst.current = null
    }
  }, [])

  return (
    <div className="cd">
      <div className="ct">Ingeniería triplica a Ciencias Sociales — brecha de 32 puntos entre escuelas</div>
      <div className="cs">% currículo entregado Primera Parte · azul = sobre promedio 25% · rojo = bajo promedio</div>
      <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:8, fontSize:10, color:'#888882', flexWrap:'wrap' }}>
        <span style={{ display:'flex', alignItems:'center', gap:5 }}>
          <span style={{ width:18, borderTop:`1.5px dashed ${COLORS.naranja}`, display:'inline-block' }}></span>Promedio 25%
        </span>
        <span style={{ display:'flex', alignItems:'center', gap:5 }}>
          <span className="ld" style={{ background:COLORS.azulMedio, borderRadius:'50%' }}></span>Sobre promedio
        </span>
        <span style={{ display:'flex', alignItems:'center', gap:5 }}>
          <span className="ld" style={{ background:COLORS.rojo, borderRadius:'50%' }}></span>Bajo promedio
        </span>
      </div>
      <div style={{ position:'relative', width:'100%', height:195 }}>
        <canvas ref={ref} />
      </div>
    </div>
  )
}

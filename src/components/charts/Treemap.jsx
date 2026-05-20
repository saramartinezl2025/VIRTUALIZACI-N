// src/components/charts/Treemap.jsx
import { useRef, useEffect } from 'react'
import * as d3 from 'd3'
import { TREEMAP } from '../../data/mockData'

export default function TreemapChart() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    d3.select(el).selectAll('*').remove()
    const W = el.offsetWidth || 440, H = 192

    const root = d3.hierarchy(TREEMAP).sum(d => d.value).sort((a, b) => b.value - a.value)
    d3.treemap().size([W, H]).paddingOuter(2).paddingInner(1.5).paddingTop(18)(root)

    const svg = d3.select(el).append('svg').attr('width', W).attr('height', H).style('display', 'block')

    root.children.forEach(p => {
      svg.append('rect').attr('x', p.x0).attr('y', p.y0)
        .attr('width', p.x1 - p.x0).attr('height', p.y1 - p.y0)
        .attr('fill', p.data.color).attr('opacity', .10).attr('rx', 3)
      if (p.x1 - p.x0 > 48) {
        svg.append('text').attr('x', p.x0 + 5).attr('y', p.y0 + 12)
          .attr('fill', p.data.color).style('font', '700 8.5px "Montserrat",sans-serif').style('letter-spacing', '.05em')
          .text(p.data.name.toUpperCase() + ' (' + p.data.value + ')')
      }
      p.children && p.children.forEach(c => {
        const cw = c.x1 - c.x0, ch = c.y1 - c.y0
        svg.append('rect').attr('x', c.x0).attr('y', c.y0).attr('width', cw).attr('height', ch)
          .attr('fill', p.data.color).attr('opacity', Math.min(0.55 + (c.value / 10) * 0.35, 0.92)).attr('rx', 2)
          .append('title').text(c.data.name + ': ' + c.value + ' programas')
        if (cw > 22 && ch > 18) {
          svg.append('text').attr('x', c.x0 + cw / 2).attr('y', c.y0 + ch / 2 - (ch > 32 ? 7 : 0))
            .attr('text-anchor', 'middle').attr('fill', '#fff')
            .style('font', (cw > 50 ? '11' : '9') + 'px "Montserrat",sans-serif').style('font-weight', '500')
            .text(c.value)
          if (ch > 32 && cw > 36) {
            svg.append('text').attr('x', c.x0 + cw / 2).attr('y', c.y0 + ch / 2 + 9)
              .attr('text-anchor', 'middle').attr('fill', 'rgba(255,255,255,.7)')
              .style('font', '8px "Montserrat",sans-serif').text(c.data.name)
          }
        }
      })
    })
  }, [])

  return (
    <div className="cd">
      <div className="ct">Especializaciones = 44% del portafolio · Salud concentra todos los Terminales</div>
      <div className="cs">64 programas por nivel académico y escuela · tamaño proporcional al volumen</div>
      <div ref={ref} style={{ width: '100%', height: 192, position: 'relative' }} />
      <div className="legend" style={{ marginTop: 7 }}>
        {TREEMAP.children.map(d => (
          <span key={d.name}><span className="ld" style={{ background: d.color }}></span>{d.name} ({d.value})</span>
        ))}
      </div>
    </div>
  )
}

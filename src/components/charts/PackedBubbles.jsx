// src/components/charts/PackedBubbles.jsx
import { useRef, useEffect } from 'react'
import * as d3 from 'd3'
import { BUBBLES, COLORS, STATE_COLORS } from '../../data/mockData'

export default function PackedBubbles() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    d3.select(el).selectAll('*').remove()
    const W = el.offsetWidth || 900, H = 310

    const root = d3.hierarchy(BUBBLES).sum(d => d.value || 0).sort((a, b) => b.value - a.value)
    d3.pack().size([W, H]).padding(5)(root)

    const svg = d3.select(el).append('svg').attr('width', W).attr('height', H).style('display', 'block')

    const stateStroke = { Completo: '#0D3B80', Fab: '#9A5500', Proyectado: '#AAAAAA' }

    root.children.forEach(group => {
      svg.append('circle').attr('cx', group.x).attr('cy', group.y).attr('r', group.r)
        .attr('fill', 'none').attr('stroke', '#E0DED8').attr('stroke-width', 1).attr('stroke-dasharray', '4,3')
      if (group.r > 40) {
        svg.append('text').attr('x', group.x).attr('y', group.y - group.r + 13)
          .attr('text-anchor', 'middle').attr('fill', '#555550')
          .style('font', '600 9px "Montserrat",sans-serif').style('letter-spacing', '.06em')
          .text(group.data.name.toUpperCase().substring(0, 18))
      }
      group.children && group.children.forEach(leaf => {
        const col = STATE_COLORS[leaf.data.estado] || '#CCC'
        const g = svg.append('g').style('cursor', 'default')
        g.append('title').text(leaf.data.name + '\n' + leaf.data.estado)
        g.append('circle').attr('cx', leaf.x).attr('cy', leaf.y).attr('r', leaf.r)
          .attr('fill', col).attr('fill-opacity', leaf.data.estado === 'Proyectado' ? 0.7 : 0.9)
          .attr('stroke', stateStroke[leaf.data.estado] || '#999').attr('stroke-width', 0.8)
        if (leaf.r > 10) {
          g.append('text').attr('x', leaf.x).attr('y', leaf.y + 1)
            .attr('text-anchor', 'middle').attr('dominant-baseline', 'middle')
            .attr('fill', leaf.data.estado === 'Proyectado' ? '#666' : '#fff')
            .style('font', (leaf.r > 16 ? '9' : '7.5') + 'px "Montserrat",sans-serif')
            .style('pointer-events', 'none')
            .text(leaf.r > 14 ? leaf.data.name.split(' ')[0] : '')
        }
      })
    })
  }, [])

  return (
    <div className="cd">
      <div className="ct">T. Empresarial e Ingeniería concentran las burbujas azules · Cs. Sociales y Salud dominan en gris</div>
      <div className="cs">Cada burbuja = 1 programa P1 · tamaño ∝ semestres · agrupado por escuela · color = estado</div>
      <div className="legend">
        <span><span className="ld" style={{ background: COLORS.azulMedio, borderRadius: '50%' }}></span>Completo</span>
        <span><span className="ld" style={{ background: COLORS.naranja,   borderRadius: '50%' }}></span>Fábrica pend.</span>
        <span><span className="ld" style={{ background: '#CCCBC6',         borderRadius: '50%' }}></span>Proyectado</span>
      </div>
      <div ref={ref} style={{ width: '100%', height: 310, overflow: 'hidden' }} />
    </div>
  )
}

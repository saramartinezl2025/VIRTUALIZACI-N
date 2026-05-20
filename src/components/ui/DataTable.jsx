// src/components/ui/DataTable.jsx
import { useState, useMemo } from 'react'
import { TABLE_DATA } from '../../data/mockData'

const STATE_COLOR  = { Completo: '#1B5FAA', Fab: '#D47A00', Proyectado: '#9A9A94' }
const STATE_BG     = { Completo: '#EEF3FA', Fab: '#FEF5E8', Proyectado: '#F9F8F6' }
const STATE_LABEL  = { Completo: 'Completo', Fab: 'Fáb. pend.', Proyectado: 'Proyectado' }

const escuelas = [...new Set(TABLE_DATA.map(r => r.esc))].sort()

export default function DataTable() {
  const [fEsc, setFEsc] = useState('')
  const [fNiv, setFNiv] = useState('')
  const [fSt,  setFSt]  = useState('')
  const [fPt,  setFPt]  = useState('')
  const [sortCol,  setSortCol]  = useState('st')
  const [sortDir,  setSortDir]  = useState(1)

  const today = new Date('2026-05-19')

  function handleSort(col) {
    if (sortCol === col) setSortDir(d => d * -1)
    else { setSortCol(col); setSortDir(1) }
  }

  const rows = useMemo(() => {
    let d = TABLE_DATA.filter(r =>
      (!fEsc || r.esc === fEsc) &&
      (!fNiv || r.niv === fNiv) &&
      (!fSt  || r.st  === fSt)  &&
      (!fPt  || r.pt  === fPt)
    )
    d.sort((a, b) => a[sortCol] < b[sortCol] ? -sortDir : a[sortCol] > b[sortCol] ? sortDir : 0)
    return d
  }, [fEsc, fNiv, fSt, fPt, sortCol, sortDir])

  function ffClass(ff, fab) {
    if (!ff || fab === 'Entregado') return ''
    const dt = new Date(ff.split('/').reverse().join('-'))
    if (dt < today) return 'cell-vencida'
    if (dt - today < 30 * 86400 * 1000) return 'cell-proxima'
    return ''
  }

  const Th = ({ col, children }) => (
    <th data-col={col} onClick={() => handleSort(col)}
      style={{ cursor: 'pointer', userSelect: 'none' }}>
      {children}{sortCol === col ? (sortDir === 1 ? ' ↑' : ' ↓') : ' ↕'}
    </th>
  )

  return (
    <div className="cd" style={{ padding: '14px 16px 0' }}>
      <div className="ct">Tabla maestra de virtualización · todos los semestres · ambas partes</div>
      <div className="cs">207 registros · cada fila = 1 semestre de 1 programa · filtrables y ordenables</div>

      <div className="tbl-filters">
        <select value={fEsc} onChange={e => setFEsc(e.target.value)}>
          <option value="">Todas las escuelas</option>
          {escuelas.map(e => <option key={e}>{e}</option>)}
        </select>
        <select value={fNiv} onChange={e => setFNiv(e.target.value)}>
          <option value="">Todos los niveles</option>
          {['Especialización','Pregrado','Maestrías','Terminal'].map(n => <option key={n}>{n}</option>)}
        </select>
        <select value={fSt} onChange={e => setFSt(e.target.value)}>
          <option value="">Todos los estados</option>
          <option value="Completo">Completo</option>
          <option value="Fab">Fáb. pend.</option>
          <option value="Proyectado">Proyectado</option>
        </select>
        <select value={fPt} onChange={e => setFPt(e.target.value)}>
          <option value="">P1 y P2</option>
          <option value="P1">P1</option>
          <option value="P2">P2</option>
        </select>
        <span className="tbl-count">{rows.length} registros</span>
      </div>

      <div className="tbl-wrap">
        <table>
          <thead>
            <tr>
              <Th col="pt">PARTE</Th>
              <Th col="esc">ESCUELA</Th>
              <Th col="niv">NIVEL</Th>
              <th>PROGRAMA</th>
              <th>SEM</th>
              <th>MOD</th>
              <Th col="cur">CURRÍCULO</Th>
              <th style={{ background: '#1B3A6B' }}>F. ENVÍO CUR.</th>
              <Th col="fab">FÁBRICA</Th>
              <th style={{ background: '#4A2800', color: '#F5C842' }}>F. ESTIPULADA FÁB.</th>
              <Th col="st">ESTADO</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? '#FAFAF8' : STATE_BG[r.st] }}>
                <td style={{ textAlign: 'center' }}>
                  <span className={`badge badge-${r.pt.toLowerCase()}`}>{r.pt}</span>
                </td>
                <td>{r.esc}</td>
                <td style={{ color: '#555550' }}>{r.niv}</td>
                <td style={{ maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: 500 }}>{r.prog}</td>
                <td style={{ textAlign: 'center' }}>{r.sem}</td>
                <td className={r.mod === 'Virtual' ? 'mod-virtual' : 'mod-hibrida'} style={{ textAlign: 'center' }}>{r.mod}</td>
                <td style={{ textAlign: 'center' }}>
                  <span className={`badge ${r.cur === 'Entregado' ? 'badge-ok' : 'badge-pend'}`}>{r.cur}</span>
                </td>
                <td style={{ textAlign: 'center', color: r.fc ? '#1B5FAA' : '#CCC' }}>{r.fc || '—'}</td>
                <td style={{ textAlign: 'center' }}>
                  <span className={`badge ${r.fab === 'Entregado' ? 'badge-ok' : 'badge-pend'}`}>{r.fab}</span>
                </td>
                <td className={ffClass(r.ff, r.fab)} style={{ textAlign: 'center' }}>{r.ff || '—'}</td>
                <td style={{ textAlign: 'center' }}>
                  <span className={`badge badge-${r.st.toLowerCase().replace('.','').replace(' ','')}`}
                    style={{ background: STATE_BG[r.st], color: STATE_COLOR[r.st], border: `1px solid ${STATE_COLOR[r.st]}40` }}>
                    {STATE_LABEL[r.st]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ height: 12 }} />
    </div>
  )
}

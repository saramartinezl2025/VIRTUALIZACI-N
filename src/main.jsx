import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, PointElement,
  LineElement, ArcElement, RadialLinearScale, TimeScale,
  BarController, LineController, ScatterController, PolarAreaController,
  Title, Tooltip, Legend, Filler,
} from 'chart.js'
import 'chartjs-adapter-luxon'

ChartJS.register(
  CategoryScale, LinearScale, BarElement, PointElement,
  LineElement, ArcElement, RadialLinearScale, TimeScale,
  BarController, LineController, ScatterController, PolarAreaController,
  Title, Tooltip, Legend, Filler
)

ChartJS.defaults.font.family = "'Montserrat', system-ui, sans-serif"
ChartJS.defaults.font.size   = 10
ChartJS.defaults.color       = '#666660'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error(error, info)
  }

  render() {
    if (this.state.error) {
      const e = this.state.error
      return (
        <div
          style={{
            padding: '28px 34px',
            fontFamily: "'Montserrat', system-ui, sans-serif",
            background: '#FDE8E6',
            color: '#1A1A17',
            minHeight: '100vh',
            boxSizing: 'border-box',
          }}
        >
          <h1 style={{ fontSize: '18px', marginBottom: '12px' }}>No se pudo mostrar el tablero</h1>
          <p
            style={{
              fontSize: '13px',
              marginBottom: '16px',
              maxWidth: '560px',
              lineHeight: 1.5,
            }}
          >
            Abre las herramientas de desarrollo (F12) → <strong>Consola</strong> y copia el mensaje de error si pides
            ayuda. Prueba también detener el servidor y volver a ejecutar <code>npm run dev</code> desde la carpeta del
            proyecto.
          </p>
          <pre
            style={{
              fontSize: '11px',
              overflow: 'auto',
              background: '#fff',
              padding: '12px',
              borderRadius: '4px',
              border: '1px solid #E0DED8',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {e?.message}
            {e?.stack ? `\n\n${e.stack}` : ''}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}

const el = document.getElementById('root')
if (!el) {
  document.body.innerHTML =
    '<p style="padding:24px;font-family:sans-serif">Error: falta <code>#root</code> en index.html.</p>'
} else {
  ReactDOM.createRoot(el).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>
  )
}

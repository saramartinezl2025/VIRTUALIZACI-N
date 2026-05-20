# Dashboard Virtualización Vertical — React

Dashboard ejecutivo CUN · React + Vite · Chart.js + D3.js

## Setup rápido

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera /dist listo para deploy
```

## Deploy en 1 click

### Netlify
1. Arrastra la carpeta `/dist` a [netlify.com/drop](https://app.netlify.com/drop)  
   _o_ conecta el repo y Netlify detecta `netlify.toml` automáticamente.

### Vercel
```bash
npx vercel --prod
```
Detecta `vercel.json` y el framework Vite automáticamente.

### GitHub Pages
```bash
npm run build
# Sube /dist a la rama gh-pages
```

## Estructura
```
src/
├── main.jsx                    ← Entry point, registro global Chart.js
├── App.jsx                     ← Layout principal, ensambla todos los componentes
├── index.css                   ← Estilos globales
├── data/
│   └── mockData.js             ← Todos los datos mock (reemplazar con API o Excel)
└── components/
    ├── charts/
    │   ├── Lollipop.jsx        ← Ranking % avance por escuela
    │   ├── Waterfall.jsx       ← Pipeline P1: 64 → 12 programas
    │   ├── Stacked100.jsx      ← Composición estado por escuela
    │   ├── Treemap.jsx         ← D3: distribución por nivel y escuela
    │   ├── DotMatrix.jsx       ← 64 programas uno a uno
    │   ├── PackedBubbles.jsx   ← D3: masa crítica por escuela y estado
    │   ├── Nightingale.jsx     ← PolarArea: volumen y entrega por escuela
    │   ├── P1vsP2.jsx          ← Comparativa primera vs segunda parte
    │   ├── Diverging.jsx       ← Desviación modalidad vs media
    │   ├── Timeline.jsx        ← Evolución temporal de entregas
    │   └── ScatterDates.jsx    ← Correlación fecha currículo vs fábrica
    └── ui/
        ├── KpiStrip.jsx        ← 5 tarjetas KPI en línea horizontal
        └── DataTable.jsx       ← Tabla maestra 207 filas con filtros y sort

## Datos mock
Editar `src/data/mockData.js` para actualizar cualquier dato.
Para conectar al Excel real, ejecutar `generate_data.py` (incluido en la raíz del proyecto original) y reemplazar los exports.

## Stack
| Librería | Versión | Uso |
|---|---|---|
| React | 18 | UI framework |
| Vite | 5 | Build tool |
| Chart.js | 4.4.1 | Todos los charts excepto D3 |
| react-chartjs-2 | 5.2.0 | Wrapper React para Chart.js |
| D3.js | 7.8.5 | Treemap + Packed Bubbles |
| Luxon + adapter | 3.4.4 | Eje de tiempo en Scatter |
```

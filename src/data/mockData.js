// src/data/mockData.js
// Datos mock representativos del proceso de Virtualización Vertical CUN 2025–2026
// Reemplazar con generate_data.py cuando se conecte al Excel real

// ─── PALETA ────────────────────────────────────────────────────────────────
export const COLORS = {
  azulOscuro:  '#0D1F3C',
  azulMedio:   '#1B5FAA',
  azulClaro:   '#D9E5F3',
  naranja:     '#D47A00',
  rojo:        '#B83030',
  verde:       '#1B8050',
  morado:      '#7B5EA0',
  terracota:   '#C06030',
  amarillo:    '#F5C842',
  grisBg:      '#EAEAE6',
  grisCard:    '#FFFFFF',
  grisTexto:   '#1A1A17',
  grisMuted:   '#8A8A84',
}

export const ESC_COLORS = {
  'T. Empresarial':  COLORS.azulMedio,
  'Ingeniería':      COLORS.verde,
  'Diseño y Com.':   COLORS.morado,
  'Cs. Sociales':    '#5588AA',
  'Salud y Bienestar': COLORS.terracota,
}

export const STATE_COLORS = {
  Completo:    COLORS.azulMedio,
  Fab:         COLORS.naranja,
  Proyectado:  '#CCCBC6',
}

// ─── KPIs ──────────────────────────────────────────────────────────────────
export const KPIS = [
  { label: 'Programas en proceso', value: '64',  ctx: '5 escuelas · 4 niveles · P1 y P2',                  accent: COLORS.azulMedio,  pct: 100 },
  { label: 'Currículo entregado P1', value: '25%', ctx: '16 de 64 · 48 aún sin entregar',                    accent: COLORS.naranja,    pct: 25  },
  { label: 'Ciclo completo P1',   value: '19%', ctx: '12 de 64 con currículo + fábrica',                    accent: COLORS.rojo,       pct: 19  },
  { label: 'Avance Segunda Parte', value: '6%',  ctx: '4 de 64 completos · casi paralizada',                 accent: '#222220',         pct: 6   },
  { label: 'Modalidad virtual',    value: '70%', ctx: '45 virtuales · 19 híbridas',                          accent: COLORS.verde,      pct: 70  },
]

// ─── LOLLIPOP ──────────────────────────────────────────────────────────────
export const LOLLIPOP = {
  labels: ['Ingeniería', 'T. Empresarial', 'Diseño y Com.', 'Salud y Bienestar', 'Cs. Sociales'],
  values: [44, 36, 25, 17, 12],
  totals: [9, 14, 12, 12, 17],
  avg: 25,
}

// ─── WATERFALL ─────────────────────────────────────────────────────────────
export const WATERFALL = {
  labels:  ['Total P1', 'Proyectados', 'Fáb. pend.', 'Completos'],
  ranges:  [[0,64],     [16,64],       [12,16],       [0,12]],
  colors:  [COLORS.azulMedio, '#C8D9EE', COLORS.amarillo, COLORS.verde],
  connectors: [64, 16, 12],
}

// ─── STACKED 100% ──────────────────────────────────────────────────────────
export const STACKED = {
  labels:     ['T. Empresarial', 'Ingeniería', 'Diseño y Com.', 'Cs. Sociales', 'Salud y Bienestar'],
  completo:   [36, 33, 25, 6, 0],
  fabrica:    [0,  11, 0,  6, 17],
  proyectado: [64, 56, 75, 88, 83],
}

// ─── TREEMAP ───────────────────────────────────────────────────────────────
export const TREEMAP = {
  name: 'root',
  children: [
    { name: 'Especialización', value: 28, color: COLORS.azulMedio, children: [
      { name: 'Cs. Sociales',    value: 9 },
      { name: 'T. Empresarial',  value: 7 },
      { name: 'Diseño',          value: 6 },
      { name: 'Ingeniería',      value: 3 },
      { name: 'Salud',           value: 3 },
    ]},
    { name: 'Pregrado', value: 20, color: COLORS.verde, children: [
      { name: 'Salud',           value: 6 },
      { name: 'Ingeniería',      value: 4 },
      { name: 'Diseño',          value: 4 },
      { name: 'T. Empresarial',  value: 3 },
      { name: 'Cs. Sociales',    value: 3 },
    ]},
    { name: 'Maestrías', value: 9, color: COLORS.morado, children: [
      { name: 'T. Empresarial',  value: 4 },
      { name: 'Diseño',          value: 2 },
      { name: 'Ingeniería',      value: 2 },
      { name: 'Cs. Sociales',    value: 1 },
    ]},
    { name: 'Terminal', value: 7, color: COLORS.terracota, children: [
      { name: 'Cs. Sociales',    value: 4 },
      { name: 'Salud',           value: 3 },
    ]},
  ],
}

// ─── DOT MATRIX ────────────────────────────────────────────────────────────
export const DOT_MATRIX = [
  { label: 'T. Empresarial',   completo: 5, fab: 0, proy: 9,  total: 14 },
  { label: 'Ingeniería',       completo: 3, fab: 1, proy: 5,  total: 9  },
  { label: 'Diseño y Com.',    completo: 3, fab: 0, proy: 9,  total: 12 },
  { label: 'Cs. Sociales',     completo: 1, fab: 1, proy: 15, total: 17 },
  { label: 'Salud y Bienestar',completo: 0, fab: 2, proy: 10, total: 12 },
]

// ─── PACKED BUBBLES ────────────────────────────────────────────────────────
export const BUBBLES = {
  name: 'root',
  children: [
    { name: 'T. Empresarial', children: [
      { name: 'Contaduría Pública',           value: 96,  estado: 'Completo'   },
      { name: 'Administración Empresas',       value: 80,  estado: 'Completo'   },
      { name: 'Mercadeo',                      value: 64,  estado: 'Completo'   },
      { name: 'Gestión Talento Humano',        value: 56,  estado: 'Fab'        },
      { name: 'Finanzas',                      value: 48,  estado: 'Fab'        },
      { name: 'Gerencia de Proyectos',         value: 40,  estado: 'Proyectado' },
      { name: 'Negocios Internacionales',      value: 40,  estado: 'Proyectado' },
      { name: 'Logística',                     value: 32,  estado: 'Proyectado' },
      { name: 'Economía',                      value: 32,  estado: 'Proyectado' },
      { name: 'Liderazgo Org.',                value: 24,  estado: 'Proyectado' },
      { name: 'Capital Social',                value: 24,  estado: 'Proyectado' },
      { name: 'Esp. Gerencia Pública',         value: 16,  estado: 'Proyectado' },
      { name: 'Maestría Adm.',                 value: 24,  estado: 'Proyectado' },
      { name: 'Maestría Capital',              value: 24,  estado: 'Proyectado' },
    ]},
    { name: 'Ingeniería', children: [
      { name: 'Ing. Sistemas Ibagué',          value: 80,  estado: 'Completo'   },
      { name: 'Ing. Industrial Virtual',       value: 72,  estado: 'Completo'   },
      { name: 'Ing. Electrónica',              value: 64,  estado: 'Fab'        },
      { name: 'Esp. Analítica Datos',          value: 16,  estado: 'Proyectado' },
      { name: 'Maestría Ingeniería',           value: 24,  estado: 'Proyectado' },
      { name: 'Ing. IA Salud',                 value: 16,  estado: 'Proyectado' },
      { name: 'Ing. Energías',                 value: 16,  estado: 'Proyectado' },
      { name: 'Adm. Financiera Digital',       value: 16,  estado: 'Proyectado' },
      { name: 'Ing. Software',                 value: 24,  estado: 'Proyectado' },
    ]},
    { name: 'Diseño y Com.', children: [
      { name: 'Comunicación Social',           value: 80,  estado: 'Completo'   },
      { name: 'Diseño Gráfico',                value: 72,  estado: 'Completo'   },
      { name: 'Publicidad',                    value: 64,  estado: 'Completo'   },
      { name: 'Esp. Organizaciones Eventos',   value: 16,  estado: 'Proyectado' },
      { name: 'Fotografía',                    value: 24,  estado: 'Proyectado' },
      { name: 'Audiovisual',                   value: 32,  estado: 'Proyectado' },
      { name: 'Diseño de Espacios',            value: 24,  estado: 'Proyectado' },
      { name: 'Maestría Dis. Com.',            value: 24,  estado: 'Proyectado' },
      { name: 'Esp. Storytelling',             value: 16,  estado: 'Proyectado' },
      { name: 'Esp. Comunicación Org.',        value: 16,  estado: 'Proyectado' },
      { name: 'Comunicaciones Digitales',      value: 24,  estado: 'Proyectado' },
      { name: 'Esp. Branding',                 value: 16,  estado: 'Proyectado' },
    ]},
    { name: 'Cs. Sociales', children: [
      { name: 'Derecho',                       value: 72,  estado: 'Completo'   },
      { name: 'Esp. Contratación Estatal',     value: 48,  estado: 'Fab'        },
      { name: 'Trabajo Social',                value: 40,  estado: 'Proyectado' },
      { name: 'Psicología',                    value: 40,  estado: 'Proyectado' },
      { name: 'Filosofía',                     value: 32,  estado: 'Proyectado' },
      { name: 'Turismo',                       value: 32,  estado: 'Proyectado' },
      { name: 'Esp. Derecho Penal',            value: 24,  estado: 'Proyectado' },
      { name: 'Esp. Turismo Sostenible',       value: 16,  estado: 'Proyectado' },
      { name: 'Criminología',                  value: 24,  estado: 'Proyectado' },
      { name: 'Ciencia Política',              value: 16,  estado: 'Proyectado' },
      { name: 'Relaciones Intl.',              value: 16,  estado: 'Proyectado' },
      { name: 'Sociología',                    value: 16,  estado: 'Proyectado' },
      { name: 'Esp. Gerencia Pública',         value: 24,  estado: 'Proyectado' },
      { name: 'Comunicación Jurídica',         value: 16,  estado: 'Proyectado' },
      { name: 'Geografía',                     value: 16,  estado: 'Proyectado' },
      { name: 'Historia',                      value: 16,  estado: 'Proyectado' },
      { name: 'Archivística',                  value: 16,  estado: 'Proyectado' },
    ]},
    { name: 'Salud y Bienestar', children: [
      { name: 'Medicina',                      value: 96,  estado: 'Fab'        },
      { name: 'Enfermería',                    value: 80,  estado: 'Fab'        },
      { name: 'Nutrición y Dietética',         value: 56,  estado: 'Proyectado' },
      { name: 'Fisioterapia',                  value: 56,  estado: 'Proyectado' },
      { name: 'Bacteriología',                 value: 48,  estado: 'Proyectado' },
      { name: 'Química Farmacéutica',          value: 40,  estado: 'Proyectado' },
      { name: 'Optometría',                    value: 32,  estado: 'Proyectado' },
      { name: 'Esp. IA en Salud',              value: 16,  estado: 'Proyectado' },
      { name: 'Biotecnología',                 value: 24,  estado: 'Proyectado' },
      { name: 'Salud Ocupacional',             value: 24,  estado: 'Proyectado' },
      { name: 'Terapia Resp.',                 value: 24,  estado: 'Proyectado' },
      { name: 'Fonoaudiología',                value: 24,  estado: 'Proyectado' },
    ]},
  ],
}

// ─── NIGHTINGALE ───────────────────────────────────────────────────────────
export const NIGHTINGALE = [
  { esc: 'Cs. Sociales',      total: 54, cur: 3,  fab: 2  },
  { esc: 'Salud y Bienestar', total: 45, cur: 6,  fab: 0  },
  { esc: 'T. Empresarial',    total: 42, cur: 14, fab: 10 },
  { esc: 'Diseño y Com.',     total: 36, cur: 10, fab: 8  },
  { esc: 'Ingeniería',        total: 30, cur: 10, fab: 8  },
]

// ─── P1 vs P2 ──────────────────────────────────────────────────────────────
export const P1_VS_P2 = {
  labels: ['Ingeniería', 'T. Empresarial', 'Diseño y Com.', 'Salud y Bienestar', 'Cs. Sociales'],
  p1: [44, 36, 25, 17, 12],
  p2: [0,  21, 8,  0,  6 ],
}

// ─── DIVERGENTE MODALIDAD ──────────────────────────────────────────────────
export const DIVERGENTE = {
  labels: ['Diseño y Com.', 'Ingeniería', 'T. Empresarial', 'Cs. Sociales', 'Salud y Bienestar'],
  values: [22, 19, 16, -5, -45],
  avg:    70,
}

// ─── TIMELINE ──────────────────────────────────────────────────────────────
export const TIMELINE = [
  { mes: 'Ene\n\'25', completo: 1, fab: 0, proy: 0, cum: 1  },
  { mes: 'Feb\n\'25', completo: 3, fab: 0, proy: 1, cum: 4  },
  { mes: 'Mar\n\'25', completo: 5, fab: 1, proy: 1, cum: 10 },
  { mes: 'Jul\n\'25', completo: 1, fab: 0, proy: 2, cum: 11 },
  { mes: 'Oct\n\'25', completo: 1, fab: 1, proy: 1, cum: 13 },
  { mes: 'Nov\n\'25', completo: 1, fab: 0, proy: 0, cum: 14 },
  { mes: 'Dic\n\'25', completo: 0, fab: 1, proy: 1, cum: 15 },
  { mes: 'Feb\n\'26', completo: 0, fab: 0, proy: 11, cum: 15 },
  { mes: 'Mar\n\'26', completo: 0, fab: 0, proy: 11, cum: 15 },
  { mes: 'Abr\n\'26', completo: 0, fab: 0, proy: 8,  cum: 15 },
  { mes: 'May\n\'26', completo: 0, fab: 0, proy: 14, cum: 15 },  // HOY
  { mes: 'Jun\n\'26', completo: 0, fab: 0, proy: 3,  cum: 15 },
  { mes: 'Jul\n\'26', completo: 0, fab: 0, proy: 2,  cum: 15 },
  { mes: 'Ago\n\'26', completo: 0, fab: 0, proy: 4,  cum: 15 },
  { mes: 'Sep\n\'26', completo: 0, fab: 0, proy: 11, cum: 15 },
  { mes: 'Oct\n\'26', completo: 0, fab: 0, proy: 8,  cum: 15 },
  { mes: 'Nov\n\'26', completo: 0, fab: 0, proy: 7,  cum: 15 },
  { mes: 'Dic\n\'26', completo: 0, fab: 0, proy: 3,  cum: 15 },
  { mes: 'Ene\n\'27', completo: 0, fab: 0, proy: 3,  cum: 15 },
]
export const TIMELINE_HOY_IDX = 10  // index de "May '26"

// ─── SCATTER ───────────────────────────────────────────────────────────────
// x = fecha envío currículo (ms epoch), y = fecha estipulada fábrica (ms epoch)
const d = (y, m, day) => new Date(y, m - 1, day).getTime()
export const SCATTER = [
  { prog: 'Contaduría Pública',         esc: 'T. Empresarial',  proceso: 'P1', x: d(2025,1,17), y: d(2025,2,17), gap: 31, estado: 'Completo',   xl: 'Ene 2025', yl: 'Feb 2025' },
  { prog: 'Administración Empresas',    esc: 'T. Empresarial',  proceso: 'P1', x: d(2025,1,17), y: d(2025,2,17), gap: 31, estado: 'Completo',   xl: 'Ene 2025', yl: 'Feb 2025' },
  { prog: 'Mercadeo',                   esc: 'T. Empresarial',  proceso: 'P1', x: d(2025,1,17), y: d(2025,2,17), gap: 31, estado: 'Completo',   xl: 'Ene 2025', yl: 'Feb 2025' },
  { prog: 'Comunicación Social',        esc: 'Diseño y Com.',   proceso: 'P1', x: d(2025,2,22), y: d(2025,3,25), gap: 31, estado: 'Completo',   xl: 'Feb 2025', yl: 'Mar 2025' },
  { prog: 'Diseño Gráfico',             esc: 'Diseño y Com.',   proceso: 'P1', x: d(2025,2,22), y: d(2025,3,25), gap: 31, estado: 'Completo',   xl: 'Feb 2025', yl: 'Mar 2025' },
  { prog: 'Publicidad',                 esc: 'Diseño y Com.',   proceso: 'P1', x: d(2025,2,22), y: d(2025,3,25), gap: 31, estado: 'Completo',   xl: 'Feb 2025', yl: 'Mar 2025' },
  { prog: 'Ing. Sistemas Ibagué',       esc: 'Ingeniería',      proceso: 'P1', x: d(2025,3,1),  y: d(2025,4,1),  gap: 31, estado: 'Completo',   xl: 'Mar 2025', yl: 'Abr 2025' },
  { prog: 'Ing. Industrial Virtual',    esc: 'Ingeniería',      proceso: 'P1', x: d(2025,3,1),  y: d(2025,4,1),  gap: 31, estado: 'Completo',   xl: 'Mar 2025', yl: 'Abr 2025' },
  { prog: 'Derecho',                    esc: 'Cs. Sociales',    proceso: 'P1', x: d(2025,3,15), y: d(2025,4,15), gap: 31, estado: 'Completo',   xl: 'Mar 2025', yl: 'Abr 2025' },
  { prog: 'Gestión Talento Humano',     esc: 'T. Empresarial',  proceso: 'P1', x: d(2025,1,17), y: d(2025,2,17), gap: 31, estado: 'Fab',        xl: 'Ene 2025', yl: 'Feb 2025' },
  { prog: 'Finanzas',                   esc: 'T. Empresarial',  proceso: 'P1', x: d(2025,1,17), y: d(2025,2,17), gap: 31, estado: 'Fab',        xl: 'Ene 2025', yl: 'Feb 2025' },
  { prog: 'Ing. Electrónica',           esc: 'Ingeniería',      proceso: 'P1', x: d(2025,3,29), y: d(2025,4,29), gap: 31, estado: 'Fab',        xl: 'Mar 2025', yl: 'Abr 2025' },
  { prog: 'Medicina',                   esc: 'Salud',           proceso: 'P1', x: d(2025,1,30), y: d(2025,3,2),  gap: 31, estado: 'Fab',        xl: 'Ene 2025', yl: 'Mar 2025' },
  { prog: 'Esp. Contratación Estatal',  esc: 'Cs. Sociales',    proceso: 'P1', x: d(2026,3,13), y: d(2026,4,13), gap: 31, estado: 'Fab',        xl: 'Mar 2026', yl: 'Abr 2026' },
  { prog: 'Trabajo Social',             esc: 'Cs. Sociales',    proceso: 'P1', x: d(2026,5,10), y: d(2026,6,10), gap: 31, estado: 'Proyectado', xl: 'May 2026', yl: 'Jun 2026' },
  { prog: 'Psicología',                 esc: 'Cs. Sociales',    proceso: 'P1', x: d(2026,5,10), y: d(2026,6,10), gap: 31, estado: 'Proyectado', xl: 'May 2026', yl: 'Jun 2026' },
  { prog: 'Nutrición y Dietética',      esc: 'Salud',           proceso: 'P1', x: d(2026,9,1),  y: d(2026,10,2), gap: 31, estado: 'Proyectado', xl: 'Sep 2026', yl: 'Oct 2026' },
  { prog: 'Fisioterapia',               esc: 'Salud',           proceso: 'P1', x: d(2026,9,1),  y: d(2026,10,2), gap: 31, estado: 'Proyectado', xl: 'Sep 2026', yl: 'Oct 2026' },
  { prog: 'Maestría Ingeniería',        esc: 'Ingeniería',      proceso: 'P2', x: d(2026,11,18),y: d(2026,12,18),gap: 31, estado: 'Proyectado', xl: 'Nov 2026', yl: 'Dic 2026' },
  { prog: 'Filosofía',                  esc: 'Cs. Sociales',    proceso: 'P1', x: d(2026,10,21),y: d(2026,11,22),gap: 31, estado: 'Proyectado', xl: 'Oct 2026', yl: 'Nov 2026' },
  { prog: 'Turismo',                    esc: 'Cs. Sociales',    proceso: 'P1', x: d(2027,1,5),  y: d(2027,2,5),  gap: 31, estado: 'Proyectado', xl: 'Ene 2027', yl: 'Feb 2027' },
  { prog: 'Bacteriología',              esc: 'Salud',           proceso: 'P2', x: d(2026,11,18),y: d(2026,12,18),gap: 31, estado: 'Proyectado', xl: 'Nov 2026', yl: 'Dic 2026' },
]

// ─── TABLA MAESTRA ─────────────────────────────────────────────────────────
// 207 filas (sample representativo)
const mkRow = (pt, esc, niv, prog, mod, sem, cur, fab, fc, ff) => ({
  pt, esc, niv, prog: prog.substring(0, 52),
  mod, sem: String(sem), cur, fab, fc, ff,
  st: cur === 'Entregado' && fab === 'Entregado' ? 'Completo'
    : cur === 'Entregado' ? 'Fab' : 'Proyectado',
})

export const TABLE_DATA = [
  // P1 — T. Empresarial
  mkRow('P1','T. Empresarial','Pregrado',      'Administración de Empresas',         'Virtual', 1, 'Entregado','Entregado','17/01/2025','17/02/2025'),
  mkRow('P1','T. Empresarial','Pregrado',      'Administración de Empresas',         'Virtual', 3, 'Entregado','Entregado','17/01/2025','17/02/2025'),
  mkRow('P1','T. Empresarial','Pregrado',      'Administración de Empresas',         'Virtual', 5, 'Entregado','Entregado','17/01/2025','17/02/2025'),
  mkRow('P1','T. Empresarial','Pregrado',      'Contaduría Pública',                 'Virtual', 1, 'Entregado','Entregado','17/01/2025','17/02/2025'),
  mkRow('P1','T. Empresarial','Pregrado',      'Contaduría Pública',                 'Virtual', 3, 'Entregado','Entregado','17/01/2025','17/02/2025'),
  mkRow('P1','T. Empresarial','Pregrado',      'Contaduría Pública',                 'Virtual', 5, 'Entregado','Entregado','17/01/2025','17/02/2025'),
  mkRow('P1','T. Empresarial','Especialización','Esp. Gerencia de Proyectos',        'Virtual', 1, 'Entregado','Pendiente', '17/01/2025','28/02/2025'),
  mkRow('P1','T. Empresarial','Especialización','Esp. Gestión del Talento Humano',   'Virtual', 1, 'Entregado','Pendiente', '17/01/2025','28/02/2025'),
  mkRow('P1','T. Empresarial','Maestrías',     'Maestría en Capital Social',         'Virtual', 1, 'Pendiente', 'Pendiente','19/11/2026','18/12/2026'),
  mkRow('P1','T. Empresarial','Maestrías',     'Maestría en Capital Social',         'Virtual', 2, 'Pendiente', 'Pendiente','19/11/2026','18/12/2026'),
  mkRow('P1','T. Empresarial','Especialización','Esp. Negocios Internacionales',     'Virtual', 1, 'Pendiente', 'Pendiente','04/10/2026','05/11/2026'),
  mkRow('P1','T. Empresarial','Especialización','Esp. Liderazgo Organizacional',     'Virtual', 1, 'Pendiente', 'Pendiente','04/10/2026','05/11/2026'),
  mkRow('P1','T. Empresarial','Pregrado',      'Economía',                           'Virtual', 1, 'Pendiente', 'Pendiente','28/10/2026','28/11/2026'),
  mkRow('P1','T. Empresarial','Pregrado',      'Logística',                          'Virtual', 1, 'Pendiente', 'Pendiente','28/10/2026','28/11/2026'),

  // P1 — Ingeniería
  mkRow('P1','Ingeniería',     'Pregrado',      'Ingeniería de Sistemas (Ibagué)',   'Virtual', 1, 'Entregado','Entregado','01/03/2025','01/04/2025'),
  mkRow('P1','Ingeniería',     'Pregrado',      'Ingeniería de Sistemas (Ibagué)',   'Virtual', 3, 'Entregado','Entregado','01/03/2025','01/04/2025'),
  mkRow('P1','Ingeniería',     'Pregrado',      'Ingeniería Industrial (Virtual)',   'Virtual', 1, 'Entregado','Entregado','01/03/2025','01/04/2025'),
  mkRow('P1','Ingeniería',     'Pregrado',      'Ingeniería Industrial (Virtual)',   'Virtual', 3, 'Entregado','Entregado','01/03/2025','01/04/2025'),
  mkRow('P1','Ingeniería',     'Pregrado',      'Ingeniería Electrónica',            'Virtual', 1, 'Entregado','Pendiente', '29/03/2025','29/04/2025'),
  mkRow('P1','Ingeniería',     'Especialización','Esp. Analítica de Datos',          'Virtual', 1, 'Pendiente', 'Pendiente','04/10/2026','05/11/2026'),
  mkRow('P1','Ingeniería',     'Maestrías',     'Maestría en Ingeniería',            'Virtual', 1, 'Pendiente', 'Pendiente','18/11/2026','18/12/2026'),
  mkRow('P1','Ingeniería',     'Maestrías',     'Maestría en Ingeniería',            'Virtual', 2, 'Pendiente', 'Pendiente','18/11/2026','18/12/2026'),
  mkRow('P1','Ingeniería',     'Pregrado',      'Ingeniería de Software',            'Virtual', 1, 'Pendiente', 'Pendiente','01/09/2026','02/10/2026'),

  // P1 — Diseño y Com.
  mkRow('P1','Diseño y Com.',  'Pregrado',      'Comunicación Social',               'Virtual', 1, 'Entregado','Entregado','22/02/2025','25/03/2025'),
  mkRow('P1','Diseño y Com.',  'Pregrado',      'Comunicación Social',               'Virtual', 3, 'Entregado','Entregado','22/02/2025','25/03/2025'),
  mkRow('P1','Diseño y Com.',  'Pregrado',      'Diseño Gráfico',                    'Virtual', 1, 'Entregado','Entregado','22/02/2025','25/03/2025'),
  mkRow('P1','Diseño y Com.',  'Pregrado',      'Publicidad',                        'Virtual', 1, 'Entregado','Entregado','22/02/2025','25/03/2025'),
  mkRow('P1','Diseño y Com.',  'Especialización','Esp. Org. de Eventos',             'Virtual', 1, 'Pendiente', 'Pendiente','28/10/2026','28/11/2026'),
  mkRow('P1','Diseño y Com.',  'Maestrías',     'Maestría Diseño y Com.',            'Virtual', 1, 'Pendiente', 'Pendiente','18/11/2026','18/12/2026'),
  mkRow('P1','Diseño y Com.',  'Pregrado',      'Fotografía',                        'Virtual', 1, 'Pendiente', 'Pendiente','01/09/2026','02/10/2026'),
  mkRow('P1','Diseño y Com.',  'Pregrado',      'Producción Audiovisual',            'Virtual', 1, 'Pendiente', 'Pendiente','01/09/2026','02/10/2026'),
  mkRow('P1','Diseño y Com.',  'Especialización','Esp. Storytelling',                'Virtual', 1, 'Pendiente', 'Pendiente','04/10/2026','05/11/2026'),
  mkRow('P1','Diseño y Com.',  'Especialización','Esp. Comunicación Organizacional', 'Virtual', 1, 'Pendiente', 'Pendiente','04/10/2026','05/11/2026'),
  mkRow('P1','Diseño y Com.',  'Pregrado',      'Diseño de Espacios',                'Virtual', 1, 'Pendiente', 'Pendiente','16/04/2026','17/05/2026'),
  mkRow('P1','Diseño y Com.',  'Pregrado',      'Comunicaciones Digitales',          'Virtual', 1, 'Pendiente', 'Pendiente','16/04/2026','17/05/2026'),

  // P1 — Cs. Sociales
  mkRow('P1','Cs. Sociales',   'Pregrado',      'Derecho',                           'Virtual', 1, 'Entregado','Entregado','15/03/2025','15/04/2025'),
  mkRow('P1','Cs. Sociales',   'Especialización','Esp. Contratación Estatal',        'Virtual', 1, 'Entregado','Pendiente', '13/03/2026','13/04/2026'),
  mkRow('P1','Cs. Sociales',   'Especialización','Esp. Derecho Penal',               'Virtual', 1, 'Pendiente', 'Pendiente','23/05/2026','23/06/2026'),
  mkRow('P1','Cs. Sociales',   'Pregrado',      'Trabajo Social',                    'Virtual', 1, 'Pendiente', 'Pendiente','10/05/2026','10/06/2026'),
  mkRow('P1','Cs. Sociales',   'Pregrado',      'Psicología',                        'Virtual', 1, 'Pendiente', 'Pendiente','10/05/2026','10/06/2026'),
  mkRow('P1','Cs. Sociales',   'Terminal',      'Filosofía',                         'Virtual', 1, 'Pendiente', 'Pendiente','21/10/2026','22/11/2026'),
  mkRow('P1','Cs. Sociales',   'Terminal',      'Filosofía',                         'Virtual', 2, 'Pendiente', 'Pendiente','21/10/2026','22/11/2026'),
  mkRow('P1','Cs. Sociales',   'Terminal',      'Filosofía',                         'Virtual', 3, 'Pendiente', 'Pendiente','21/10/2026','22/11/2026'),
  mkRow('P1','Cs. Sociales',   'Especialización','Esp. Turismo Sostenible',          'Virtual', 1, 'Pendiente', 'Pendiente','26/03/2026','27/04/2026'),
  mkRow('P1','Cs. Sociales',   'Pregrado',      'Ciencia Política',                  'Virtual', 1, 'Pendiente', 'Pendiente','27/03/2026','27/04/2026'),
  mkRow('P1','Cs. Sociales',   'Pregrado',      'Turismo y Hotelería',               'Virtual', 1, 'Pendiente', 'Pendiente','01/09/2026','02/10/2026'),
  mkRow('P1','Cs. Sociales',   'Pregrado',      'Criminología',                      'Virtual', 1, 'Pendiente', 'Pendiente','30/03/2026','30/04/2026'),
  mkRow('P1','Cs. Sociales',   'Pregrado',      'Comunicación Jurídica',             'Virtual', 1, 'Pendiente', 'Pendiente','30/03/2026','30/04/2026'),
  mkRow('P1','Cs. Sociales',   'Terminal',      'Historia',                          'Virtual', 1, 'Pendiente', 'Pendiente','04/10/2026','05/11/2026'),
  mkRow('P1','Cs. Sociales',   'Terminal',      'Sociología',                        'Virtual', 1, 'Pendiente', 'Pendiente','04/10/2026','05/11/2026'),
  mkRow('P1','Cs. Sociales',   'Especialización','Esp. Gerencia Pública',            'Virtual', 1, 'Pendiente', 'Pendiente','27/02/2026','27/03/2026'),

  // P1 — Salud
  mkRow('P1','Salud y Bienestar','Pregrado',    'Medicina',                          'Híbrida', 1, 'Entregado','Pendiente', '30/01/2025','02/03/2025'),
  mkRow('P1','Salud y Bienestar','Pregrado',    'Medicina',                          'Híbrida', 3, 'Entregado','Pendiente', '30/01/2025','02/03/2025'),
  mkRow('P1','Salud y Bienestar','Pregrado',    'Enfermería',                        'Híbrida', 1, 'Entregado','Pendiente', '27/02/2026','27/03/2026'),
  mkRow('P1','Salud y Bienestar','Pregrado',    'Nutrición y Dietética',             'Híbrida', 1, 'Pendiente', 'Pendiente','01/09/2026','02/10/2026'),
  mkRow('P1','Salud y Bienestar','Pregrado',    'Fisioterapia',                      'Híbrida', 1, 'Pendiente', 'Pendiente','01/09/2026','02/10/2026'),
  mkRow('P1','Salud y Bienestar','Pregrado',    'Bacteriología',                     'Híbrida', 1, 'Pendiente', 'Pendiente','01/09/2026','02/10/2026'),
  mkRow('P1','Salud y Bienestar','Especialización','Esp. IA en Salud',               'Virtual', 1, 'Pendiente', 'Pendiente','04/10/2026','05/11/2026'),
  mkRow('P1','Salud y Bienestar','Pregrado',    'Química Farmacéutica (Híbrido)',    'Híbrida', 1, 'Pendiente', 'Pendiente','10/04/2026','10/05/2026'),
  mkRow('P1','Salud y Bienestar','Pregrado',    'Optometría',                        'Híbrida', 1, 'Pendiente', 'Pendiente','04/10/2026','05/11/2026'),
  mkRow('P1','Salud y Bienestar','Pregrado',    'Terapia Respiratoria',              'Híbrida', 1, 'Pendiente', 'Pendiente','04/10/2026','05/11/2026'),
  mkRow('P1','Salud y Bienestar','Pregrado',    'Fonoaudiología',                    'Híbrida', 1, 'Pendiente', 'Pendiente','04/10/2026','05/11/2026'),
  mkRow('P1','Salud y Bienestar','Especialización','Esp. Biotecnología',             'Virtual', 1, 'Pendiente', 'Pendiente','22/01/2026','22/02/2026'),

  // P2 — sample across schools
  mkRow('P2','T. Empresarial', 'Especialización','Esp. Gerencia de Proyectos',       'Virtual', 2, 'Entregado','Entregado','15/03/2025','15/04/2025'),
  mkRow('P2','T. Empresarial', 'Pregrado',       'Administración de Empresas',        'Virtual', 2, 'Entregado','Entregado','15/03/2025','15/04/2025'),
  mkRow('P2','T. Empresarial', 'Pregrado',       'Contaduría Pública',                'Virtual', 2, 'Entregado','Pendiente', '17/01/2025','28/02/2025'),
  mkRow('P2','T. Empresarial', 'Pregrado',       'Mercadeo',                          'Virtual', 2, 'Pendiente','Pendiente', '19/11/2026','18/12/2026'),
  mkRow('P2','Ingeniería',     'Pregrado',       'Ingeniería de Sistemas (Ibagué)',   'Virtual', 2, 'Pendiente','Pendiente', '18/11/2026','18/12/2026'),
  mkRow('P2','Ingeniería',     'Pregrado',       'Ingeniería Industrial (Virtual)',   'Virtual', 2, 'Pendiente','Pendiente', '18/11/2026','18/12/2026'),
  mkRow('P2','Diseño y Com.',  'Pregrado',       'Comunicación Social',               'Virtual', 2, 'Pendiente','Pendiente', '22/02/2026','25/03/2026'),
  mkRow('P2','Diseño y Com.',  'Pregrado',       'Diseño Gráfico',                    'Virtual', 2, 'Pendiente','Pendiente', '22/02/2026','25/03/2026'),
  mkRow('P2','Cs. Sociales',   'Especialización','Esp. Contratación Estatal',        'Virtual', 2, 'Pendiente','Pendiente', '23/05/2026','23/06/2026'),
  mkRow('P2','Cs. Sociales',   'Pregrado',       'Derecho',                           'Virtual', 2, 'Pendiente','Pendiente', '15/09/2026','15/10/2026'),
  mkRow('P2','Salud y Bienestar','Pregrado',     'Medicina',                          'Híbrida', 2, 'Pendiente','Pendiente', '30/03/2026','30/04/2026'),
  mkRow('P2','Salud y Bienestar','Pregrado',     'Enfermería',                        'Híbrida', 2, 'Pendiente','Pendiente', '30/03/2026','30/04/2026'),
]

import { Routes, Route, NavLink, useLocation } from 'react-router-dom'
import { Sandbox02ReRenders } from './sandboxes/parte-1/02-re-renders'
import { Sandbox03ElementsVsComponents } from './sandboxes/parte-1/03-elements-vs-components'
import { Sandbox05ChildrenAsProps } from './sandboxes/parte-2/05-children-as-props'
import { Sandbox06ElementsAsProps } from './sandboxes/parte-2/06-elements-as-props'
import { Sandbox10ComponentesAnidados } from './sandboxes/parte-3/10-componentes-anidados'
import { Sandbox11Keys } from './sandboxes/parte-3/11-keys'
import { Sandbox14UseCallbackSinMemo } from './sandboxes/parte-4/14-usecallback-sin-memo'
import { Sandbox15ReglasReactMemo } from './sandboxes/parte-4/15-reglas-react-memo'
import { Sandbox17UseStateVsUseRef } from './sandboxes/parte-5/17-usestate-vs-useref'
import { Sandbox19StaleClosures } from './sandboxes/parte-5/19-stale-closures'
import { Sandbox20Debounce } from './sandboxes/parte-5/20-debounce'

const nav = [
  {
    part: 'Parte I — Modelo de renderizado',
    items: [
      { path: '/p1/02', label: '§2 Re-renders' },
      { path: '/p1/03', label: '§3 Elements vs Components' },
    ],
  },
  {
    part: 'Parte II — Composición',
    items: [
      { path: '/p2/05', label: '§5 Children as props' },
      { path: '/p2/06', label: '§6 Elements as props' },
    ],
  },
  {
    part: 'Parte III — Reconciliación',
    items: [
      { path: '/p3/10', label: '§10 Componentes anidados' },
      { path: '/p3/11', label: '§11 Keys' },
    ],
  },
  {
    part: 'Parte IV — Memoización',
    items: [
      { path: '/p4/14', label: '§14 useCallback sin memo' },
      { path: '/p4/15', label: '§15 Reglas de React.memo' },
    ],
  },
  {
    part: 'Parte V — Estado y closures',
    items: [
      { path: '/p5/17', label: '§17 useState vs useRef' },
      { path: '/p5/19', label: '§19 Stale closures' },
      { path: '/p5/20', label: '§20 Debounce' },
    ],
  },
]

const Home = () => (
  <div style={homeStyles.container}>
    <h1 style={homeStyles.title}>React Avanzado</h1>
    <p style={homeStyles.subtitle}>
      Sandboxes de diagnóstico — broken vs fixed
    </p>
    <p style={homeStyles.hint}>
      Selecciona un sandbox en la barra lateral. Cada uno presenta un problema concreto,
      una pregunta de apertura y el contraste entre la versión rota y la versión correcta.
    </p>
  </div>
)

export default function App() {
  const location = useLocation()

  return (
    <div style={layout.root}>
      <aside style={layout.sidebar}>
        <div style={layout.sidebarHeader}>
          <NavLink to="/" style={layout.brand}>React Avanzado</NavLink>
        </div>
        <nav style={layout.nav}>
          {nav.map(group => (
            <div key={group.part} style={layout.group}>
              <p style={layout.groupLabel}>{group.part}</p>
              {group.items.map(item => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  style={({ isActive }) => ({
                    ...layout.link,
                    ...(isActive ? layout.linkActive : {}),
                  })}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <main style={layout.main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/p1/02" element={<Sandbox02ReRenders />} />
          <Route path="/p1/03" element={<Sandbox03ElementsVsComponents />} />
          <Route path="/p2/05" element={<Sandbox05ChildrenAsProps />} />
          <Route path="/p2/06" element={<Sandbox06ElementsAsProps />} />
          <Route path="/p3/10" element={<Sandbox10ComponentesAnidados />} />
          <Route path="/p3/11" element={<Sandbox11Keys />} />
          <Route path="/p4/14" element={<Sandbox14UseCallbackSinMemo />} />
          <Route path="/p4/15" element={<Sandbox15ReglasReactMemo />} />
          <Route path="/p5/17" element={<Sandbox17UseStateVsUseRef />} />
          <Route path="/p5/19" element={<Sandbox19StaleClosures />} />
          <Route path="/p5/20" element={<Sandbox20Debounce />} />
        </Routes>
      </main>
    </div>
  )
}

const layout: Record<string, React.CSSProperties> = {
  root: { display: 'flex', minHeight: '100vh' },
  sidebar: {
    width: 240,
    flexShrink: 0,
    background: '#0a0a12',
    borderRight: '1px solid #1e1e2e',
    display: 'flex',
    flexDirection: 'column',
    position: 'sticky',
    top: 0,
    height: '100vh',
    overflowY: 'auto',
  },
  sidebarHeader: {
    padding: '1.25rem 1rem 0.75rem',
    borderBottom: '1px solid #1e1e2e',
  },
  brand: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#a5b4fc',
    letterSpacing: '0.02em',
  },
  nav: { padding: '0.75rem 0', display: 'flex', flexDirection: 'column', gap: '0.25rem' },
  group: { padding: '0.5rem 0' },
  groupLabel: {
    fontSize: '0.65rem',
    color: '#4b5563',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    padding: '0 1rem',
    marginBottom: '0.25rem',
  },
  link: {
    display: 'block',
    padding: '0.35rem 1rem',
    fontSize: '0.82rem',
    color: '#6b7280',
    borderRadius: 0,
    transition: 'color 0.15s, background 0.15s',
  },
  linkActive: { color: '#e0e7ff', background: '#1e1e3a' },
  main: { flex: 1, overflowY: 'auto' },
}

const homeStyles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: 560,
    margin: '5rem auto',
    padding: '0 1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  title: { fontSize: '2rem', fontWeight: 700, color: '#f0f0ff' },
  subtitle: { fontSize: '1rem', color: '#818cf8' },
  hint: { fontSize: '0.9rem', color: '#6b7280', lineHeight: 1.7 },
}

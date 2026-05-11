import { useState, ReactNode } from 'react'

let slowListRenders = 0

const SlowList = () => {
  slowListRenders++
  return (
    <div style={card}>
      <p style={{ color: '#4ade80', fontSize: '0.8rem' }}>SlowList</p>
      <p>Renders: <strong style={{ color: '#4ade80' }}>{slowListRenders}</strong></p>
      <p style={{ fontSize: '0.78rem', color: '#6b7280', marginTop: 4 }}>
        El estado scrollY vive en ScrollContainer, no en el padre de SlowList. No se re-renderiza.
      </p>
    </div>
  )
}

const ScrollContainer = ({ children }: { children: ReactNode }) => {
  const [scrollY, setScrollY] = useState(0)

  return (
    <div
      onScroll={e => setScrollY((e.target as HTMLDivElement).scrollTop)}
      style={scrollBox}
    >
      <div style={stickyNav}>
        <span style={{ fontSize: '0.8rem', color: '#a5b4fc' }}>Nav flotante — scrollY: {Math.round(scrollY)}px</span>
      </div>
      {/* children se creó en el scope del padre de ScrollContainer,
          no en ScrollContainer. Cuando scrollY cambia, solo ScrollContainer
          se re-renderiza. children ya llegó construido. */}
      {children}
    </div>
  )
}

export const Fixed = () => (
  <ScrollContainer>
    <SlowList />
    <div style={{ height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4b5563' }}>
      ↕ Haz scroll aquí
    </div>
  </ScrollContainer>
)

const scrollBox: React.CSSProperties = { height: 260, overflowY: 'scroll', position: 'relative', border: '1px solid #2a2a3a', borderRadius: 8 }
const stickyNav: React.CSSProperties = { position: 'sticky', top: 0, background: '#12121a', borderBottom: '1px solid #2a2a3a', padding: '0.5rem 1rem', zIndex: 1 }
const card: React.CSSProperties = { background: '#1e1e2e', border: '1px solid #3f3f5a', borderRadius: 8, padding: '1rem', margin: '1rem' }

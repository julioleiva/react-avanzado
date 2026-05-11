import { useState, useRef } from 'react'

let slowListRenders = 0

const SlowList = () => {
  slowListRenders++
  return (
    <div style={card}>
      <p style={{ color: '#f87171', fontSize: '0.8rem' }}>SlowList</p>
      <p>Renders: <strong style={{ color: '#fb923c' }}>{slowListRenders}</strong></p>
      <p style={{ fontSize: '0.78rem', color: '#6b7280', marginTop: 4 }}>
        Se re-renderiza con cada píxel de scroll porque el estado scrollY vive en el padre
      </p>
    </div>
  )
}

export const Broken = () => {
  const [scrollY, setScrollY] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div style={outer}>
      <div
        ref={containerRef}
        onScroll={e => setScrollY((e.target as HTMLDivElement).scrollTop)}
        style={scrollContainer}
      >
        <div style={stickyNav}>
          <span style={{ fontSize: '0.8rem', color: '#a5b4fc' }}>Nav flotante — scrollY: {Math.round(scrollY)}px</span>
        </div>
        <SlowList />
        <div style={{ height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4b5563' }}>
          ↕ Haz scroll aquí
        </div>
      </div>
    </div>
  )
}

const outer: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '0.75rem' }
const scrollContainer: React.CSSProperties = { height: 260, overflowY: 'scroll', position: 'relative', border: '1px solid #2a2a3a', borderRadius: 8 }
const stickyNav: React.CSSProperties = { position: 'sticky', top: 0, background: '#12121a', borderBottom: '1px solid #2a2a3a', padding: '0.5rem 1rem', zIndex: 1 }
const card: React.CSSProperties = { background: '#1e1e2e', border: '1px solid #3f3f5a', borderRadius: 8, padding: '1rem', margin: '1rem' }

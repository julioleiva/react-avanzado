import { useState } from 'react'

const heavy = (label: string) => {
  const start = performance.now()
  while (performance.now() - start < 80) { /* trabajo pesado simulado */ }
  return label
}

const SlowComponent = () => {
  const label = heavy('SlowComponent')
  return (
    <div style={card}>
      <p style={{ color: '#4ade80', fontSize: '0.8rem' }}>SlowComponent</p>
      <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: 4 }}>
        {label} — tarda ~80ms en renderizar
      </p>
    </div>
  )
}

export const Fixed = () => {
  const [show, setShow] = useState(false)

  // Crear el element NO ejecuta SlowComponent.
  // Es solo un objeto: { type: SlowComponent, props: {} }
  const slowElement = <SlowComponent />

  return (
    <div style={container}>
      <div style={row}>
        <button onClick={() => setShow(s => !s)} style={btn}>
          {show ? 'Ocultar' : 'Mostrar'}
        </button>
        <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
          El element existe, pero SlowComponent solo se ejecuta cuando show es true
        </span>
      </div>

      {show && slowElement}

      <pre style={{ fontSize: '0.78rem' }}>{`const Fixed = () => {
  // Crear el element es baratísimo: solo crea un objeto descriptor.
  // React decide si ejecutar SlowComponent cuando procesa el árbol.
  const slowElement = <SlowComponent />
  return show && slowElement
}`}</pre>
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }
const btn: React.CSSProperties = { background: '#14532d', color: '#86efac', padding: '0.5rem 1.25rem', fontWeight: 600 }
const card: React.CSSProperties = { background: '#1e1e2e', border: '1px solid #3f3f5a', borderRadius: 8, padding: '1rem' }

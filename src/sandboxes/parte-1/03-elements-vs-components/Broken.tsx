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
      <p style={{ color: '#f87171', fontSize: '0.8rem' }}>SlowComponent</p>
      <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: 4 }}>
        {label} — tarda ~80ms en renderizar
      </p>
    </div>
  )
}

export const Broken = () => {
  const [show, setShow] = useState(false)

  return (
    <div style={container}>
      <div style={row}>
        <button onClick={() => setShow(s => !s)} style={btn}>
          {show ? 'Ocultar' : 'Mostrar'}
        </button>
        <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
          Aquí <code>&lt;SlowComponent /&gt;</code> se invoca siempre, aunque no se muestre
        </span>
      </div>

      {/* SlowComponent se ejecuta SIEMPRE porque está dentro del return,
          antes de que el condicional decida si renderizarlo */}
      {show && <SlowComponent />}

      <pre style={{ fontSize: '0.78rem' }}>{`const Broken = () => {
  // SlowComponent se ejecuta en cada render de Broken
  // aunque show === false y no aparezca en pantalla
  return show && <SlowComponent />
}`}</pre>
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }
const btn: React.CSSProperties = { background: '#3730a3', color: '#e0e7ff', padding: '0.5rem 1.25rem', fontWeight: 600 }
const card: React.CSSProperties = { background: '#1e1e2e', border: '1px solid #3f3f5a', borderRadius: 8, padding: '1rem' }

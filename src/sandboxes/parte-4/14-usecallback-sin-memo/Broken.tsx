import { useState, useCallback } from 'react'

let childRenders = 0

// Sin React.memo: se re-renderiza siempre que el padre se re-renderice
const Child = ({ onClick }: { onClick: () => void }) => {
  childRenders++
  return (
    <div style={card}>
      <p style={{ fontSize: '0.8rem', color: '#f87171' }}>Child (sin React.memo)</p>
      <p>Renders: <strong style={{ color: '#fb923c' }}>{childRenders}</strong></p>
      <button onClick={onClick} style={childBtn}>Acción del hijo</button>
      <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: 6 }}>
        useCallback en el padre es completamente inútil aquí
      </p>
    </div>
  )
}

export const Broken = () => {
  const [count, setCount] = useState(0)

  // useCallback mantiene la referencia estable...
  // ...pero Child no tiene React.memo, así que se re-renderiza igualmente
  const handleClick = useCallback(() => {
    console.log('acción')
  }, [])

  return (
    <div style={container}>
      <div style={row}>
        <button onClick={() => setCount(c => c + 1)} style={btn}>
          Re-render padre #{count}
        </button>
        <code style={{ fontSize: '0.78rem', color: '#6b7280' }}>
          useCallback ✓ · React.memo ✗
        </code>
      </div>
      <Child onClick={handleClick} />
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '1rem' }
const btn: React.CSSProperties = { background: '#3730a3', color: '#e0e7ff', padding: '0.5rem 1.25rem', fontWeight: 600 }
const childBtn: React.CSSProperties = { background: '#1e1e3a', color: '#a5b4fc', padding: '0.3rem 0.75rem', fontSize: '0.8rem', marginTop: 8 }
const card: React.CSSProperties = { background: '#1e1e2e', border: '1px solid #3f3f5a', borderRadius: 8, padding: '1rem' }

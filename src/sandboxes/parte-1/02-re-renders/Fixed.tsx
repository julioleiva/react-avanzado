import { useState } from 'react'

let renderCount = 0

const ExpensiveChild = () => {
  renderCount++
  return (
    <div style={card}>
      <p style={{ color: '#4ade80', fontSize: '0.8rem', marginBottom: 4 }}>ExpensiveChild</p>
      <p>Renders: <strong style={{ color: '#4ade80' }}>{renderCount}</strong></p>
      <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: 4 }}>
        El contador está en un componente separado. ExpensiveChild no se re-renderiza.
      </p>
    </div>
  )
}

const Counter = () => {
  const [count, setCount] = useState(0)
  return (
    <div style={row}>
      <button onClick={() => setCount(c => c + 1)} style={btn}>
        Clicks: {count}
      </button>
      <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
        El estado vive aquí. Solo Counter se re-renderiza.
      </span>
    </div>
  )
}

export const Fixed = () => (
  <div style={container}>
    <Counter />
    <ExpensiveChild />
  </div>
)

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '1rem' }
const btn: React.CSSProperties = { background: '#14532d', color: '#86efac', padding: '0.5rem 1.25rem', fontWeight: 600 }
const card: React.CSSProperties = {
  background: '#1e1e2e', border: '1px solid #3f3f5a',
  borderRadius: 8, padding: '1rem',
}

import { useState } from 'react'

let renderCount = 0

const ExpensiveChild = () => {
  renderCount++
  return (
    <div style={card}>
      <p style={{ color: '#f87171', fontSize: '0.8rem', marginBottom: 4 }}>ExpensiveChild</p>
      <p>Renders: <strong style={{ color: '#fb923c' }}>{renderCount}</strong></p>
      <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: 4 }}>
        No recibe props. No tiene estado. Pero se re-renderiza igual.
      </p>
    </div>
  )
}

export const Broken = () => {
  const [count, setCount] = useState(0)

  return (
    <div style={container}>
      <div style={row}>
        <button onClick={() => setCount(c => c + 1)} style={btn}>
          Clicks: {count}
        </button>
        <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
          Cada click re-renderiza App → todos los hijos re-renderizan
        </span>
      </div>
      <ExpensiveChild />
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '1rem' }
const btn: React.CSSProperties = { background: '#3730a3', color: '#e0e7ff', padding: '0.5rem 1.25rem', fontWeight: 600 }
const card: React.CSSProperties = {
  background: '#1e1e2e', border: '1px solid #3f3f5a',
  borderRadius: 8, padding: '1rem',
}

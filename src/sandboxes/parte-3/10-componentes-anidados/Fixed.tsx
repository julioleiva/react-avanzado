import { useState } from 'react'

// Card definida a nivel de módulo: misma referencia en todos los renders de Page
const Card = () => {
  const [selected, setSelected] = useState(false)
  return (
    <div
      onClick={() => setSelected(s => !s)}
      style={{ ...card, borderColor: selected ? '#4ade80' : '#3f3f5a' }}
    >
      <p style={{ fontSize: '0.8rem', color: '#4ade80' }}>Card (definida fuera)</p>
      <p style={{ fontSize: '0.85rem', marginTop: 4 }}>
        {selected ? '✓ Seleccionada' : 'Click para seleccionar'}
      </p>
      <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: 6 }}>
        El estado persiste aunque el padre se re-renderice
      </p>
    </div>
  )
}

export const Fixed = () => {
  const [count, setCount] = useState(0)

  return (
    <div style={container}>
      <div style={row}>
        <button onClick={() => setCount(c => c + 1)} style={btn}>
          Re-render nº {count}
        </button>
        <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
          Card se re-renderiza pero no se remonta — el estado persiste
        </span>
      </div>
      <Card />
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '1rem' }
const btn: React.CSSProperties = { background: '#14532d', color: '#86efac', padding: '0.5rem 1.25rem', fontWeight: 600 }
const card: React.CSSProperties = {
  background: '#1e1e2e', border: '2px solid #3f3f5a',
  borderRadius: 8, padding: '1rem', cursor: 'pointer',
  transition: 'border-color 0.2s',
}

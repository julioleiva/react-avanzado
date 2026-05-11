import { useState, useCallback, memo } from 'react'

let childRenders = 0

// Con React.memo: compara props. Si onClick no cambió, no re-renderiza.
const Child = memo(({ onClick }: { onClick: () => void }) => {
  childRenders++
  return (
    <div style={card}>
      <p style={{ fontSize: '0.8rem', color: '#4ade80' }}>Child (con React.memo)</p>
      <p>Renders: <strong style={{ color: '#4ade80' }}>{childRenders}</strong></p>
      <button onClick={onClick} style={childBtn}>Acción del hijo</button>
      <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: 6 }}>
        Ahora useCallback tiene sentido: preserva la referencia para que React.memo funcione
      </p>
    </div>
  )
})

export const Fixed = () => {
  const [count, setCount] = useState(0)

  // Ahora useCallback SÍ importa: Child tiene React.memo y compara onClick por referencia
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
          useCallback ✓ · React.memo ✓
        </code>
      </div>
      <Child onClick={handleClick} />
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '1rem' }
const btn: React.CSSProperties = { background: '#14532d', color: '#86efac', padding: '0.5rem 1.25rem', fontWeight: 600 }
const childBtn: React.CSSProperties = { background: '#052e16', color: '#86efac', padding: '0.3rem 0.75rem', fontSize: '0.8rem', marginTop: 8 }
const card: React.CSSProperties = { background: '#1e1e2e', border: '1px solid #3f3f5a', borderRadius: 8, padding: '1rem' }

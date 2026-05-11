import { useState, memo } from 'react'

let renders = 0

const MemoList = memo(({ items }: { items: string[] }) => {
  renders++
  return (
    <div style={card}>
      <p style={{ fontSize: '0.8rem', color: '#f87171' }}>MemoList</p>
      <p>Renders: <strong style={{ color: '#fb923c' }}>{renders}</strong></p>
      <ul style={{ marginTop: 8, paddingLeft: 16 }}>
        {items.map((item, i) => <li key={i} style={{ fontSize: '0.82rem', color: '#9ca3af' }}>{item}</li>)}
      </ul>
    </div>
  )
})

export const Broken = () => {
  const [count, setCount] = useState(0)

  // Regla 1 rota: el array se crea en cada render → referencia nueva → memo inútil
  const items = ['Diseño', 'Desarrollo', 'QA']

  return (
    <div style={container}>
      <div style={row}>
        <button onClick={() => setCount(c => c + 1)} style={btn}>
          Re-render padre #{count}
        </button>
        <span style={{ fontSize: '0.78rem', color: '#f87171' }}>
          items se recrea en cada render → nueva referencia → React.memo no puede saltarse el re-render
        </span>
      </div>
      <MemoList items={items} />
      <pre style={{ fontSize: '0.76rem' }}>{`// items es una referencia nueva en cada render
const items = ['Diseño', 'Desarrollo', 'QA']
// React.memo compara: items_anterior === items_nuevo → false → re-render`}</pre>
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }
const btn: React.CSSProperties = { background: '#3730a3', color: '#e0e7ff', padding: '0.5rem 1.25rem', fontWeight: 600, flexShrink: 0 }
const card: React.CSSProperties = { background: '#1e1e2e', border: '1px solid #3f3f5a', borderRadius: 8, padding: '1rem' }

import { useState, memo, useMemo } from 'react'

let renders = 0

const MemoList = memo(({ items }: { items: string[] }) => {
  renders++
  return (
    <div style={card}>
      <p style={{ fontSize: '0.8rem', color: '#4ade80' }}>MemoList</p>
      <p>Renders: <strong style={{ color: '#4ade80' }}>{renders}</strong></p>
      <ul style={{ marginTop: 8, paddingLeft: 16 }}>
        {items.map((item, i) => <li key={i} style={{ fontSize: '0.82rem', color: '#9ca3af' }}>{item}</li>)}
      </ul>
    </div>
  )
})

export const Fixed = () => {
  const [count, setCount] = useState(0)

  // useMemo preserva la referencia entre renders mientras las deps no cambien
  const items = useMemo(() => ['Diseño', 'Desarrollo', 'QA'], [])

  return (
    <div style={container}>
      <div style={row}>
        <button onClick={() => setCount(c => c + 1)} style={btn}>
          Re-render padre #{count}
        </button>
        <span style={{ fontSize: '0.78rem', color: '#4ade80' }}>
          items es siempre la misma referencia → React.memo puede saltarse el re-render
        </span>
      </div>
      <MemoList items={items} />
      <pre style={{ fontSize: '0.76rem' }}>{`// useMemo preserva la referencia
const items = useMemo(() => ['Diseño', 'Desarrollo', 'QA'], [])
// React.memo compara: items_anterior === items_nuevo → true → skip`}</pre>
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }
const btn: React.CSSProperties = { background: '#14532d', color: '#86efac', padding: '0.5rem 1.25rem', fontWeight: 600, flexShrink: 0 }
const card: React.CSSProperties = { background: '#1e1e2e', border: '1px solid #3f3f5a', borderRadius: 8, padding: '1rem' }

import { useState } from 'react'

const initialItems = [
  { id: 1, name: 'Diseño' },
  { id: 2, name: 'Desarrollo' },
  { id: 3, name: 'QA' },
]

const Row = ({ name }: { name: string }) => {
  const [note, setNote] = useState('')
  return (
    <div style={row}>
      <span style={label}>{name}</span>
      <input
        style={input}
        placeholder="Escribe una nota..."
        value={note}
        onChange={e => setNote(e.target.value)}
      />
    </div>
  )
}

export const Broken = () => {
  const [items, setItems] = useState(initialItems)

  const addAtTop = () =>
    setItems(prev => [{ id: Date.now(), name: `Nuevo ${prev.length + 1}` }, ...prev])

  const shuffle = () =>
    setItems(prev => [...prev].sort(() => Math.random() - 0.5))

  return (
    <div style={container}>
      <div style={actions}>
        <button onClick={addAtTop} style={btn}>+ Añadir al principio</button>
        <button onClick={shuffle} style={btn}>⇄ Mezclar</button>
        <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>
          Escribe notas, luego añade/mezcla — las notas se asocian a la posición, no al item
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {/* Sin key: React compara por posición. Al reordenar, los estados
            (notas) quedan en la posición original, no siguen al item */}
        {items.map(item => (
          <Row name={item.name} />
        ))}
      </div>
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const actions: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }
const btn: React.CSSProperties = { background: '#3730a3', color: '#e0e7ff', padding: '0.4rem 0.875rem', fontWeight: 600, fontSize: '0.8rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#1e1e2e', border: '1px solid #3f3f5a', borderRadius: 6, padding: '0.5rem 0.75rem' }
const label: React.CSSProperties = { width: 110, fontSize: '0.85rem', color: '#a5b4fc', flexShrink: 0 }
const input: React.CSSProperties = { flex: 1, background: '#12121a', border: '1px solid #2a2a3a', borderRadius: 4, padding: '0.3rem 0.5rem', color: '#e8e8f0', fontSize: '0.8rem' }

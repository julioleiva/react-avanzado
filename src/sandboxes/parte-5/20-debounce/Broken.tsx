import { useState } from 'react'

const debounce = <T extends unknown[]>(fn: (...args: T) => void, ms: number) => {
  let timer: ReturnType<typeof setTimeout>
  return (...args: T) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), ms)
  }
}

let callCount = 0
let fireCount = 0

export const Broken = () => {
  const [query, setQuery] = useState('')
  const [log, setLog] = useState<string[]>([])

  // ❌ debounce se recrea en cada render: nuevo timer interno, nunca se dispara
  const handleSearch = debounce((value: string) => {
    fireCount++
    setLog(prev => [...prev, `✓ Búsqueda ejecutada: "${value}"`])
  }, 600)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    callCount++
    setQuery(e.target.value)
    handleSearch(e.target.value)
    setLog(prev => [...prev.slice(-6), `llamada #${callCount}: "${e.target.value}"`])
  }

  return (
    <div style={container}>
      <input
        style={input}
        placeholder="Escribe algo rápido..."
        value={query}
        onChange={handleChange}
      />
      <p style={{ fontSize: '0.78rem', color: '#f87171' }}>
        El debounce nunca se dispara — cada render recrea la función con un timer nuevo
      </p>
      <div style={logBox}>
        {log.length === 0
          ? <span style={{ color: '#4b5563', fontSize: '0.8rem' }}>El log aparecerá aquí...</span>
          : log.map((entry, i) => (
            <p key={i} style={{ fontSize: '0.78rem', color: entry.startsWith('✓') ? '#4ade80' : '#6b7280' }}>
              {entry}
            </p>
          ))
        }
      </div>
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '0.75rem' }
const input: React.CSSProperties = { background: '#12121a', border: '1px solid #2a2a3a', borderRadius: 6, padding: '0.5rem 0.75rem', color: '#e8e8f0', fontSize: '0.9rem', width: '100%' }
const logBox: React.CSSProperties = { background: '#12121a', border: '1px solid #2a2a3a', borderRadius: 6, padding: '0.75rem', minHeight: 80, display: 'flex', flexDirection: 'column', gap: 2 }

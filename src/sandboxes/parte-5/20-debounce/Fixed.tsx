import { useState, useCallback, useEffect, useRef, useMemo } from 'react'

const debounce = <T extends unknown[]>(fn: (...args: T) => void, ms: number) => {
  let timer: ReturnType<typeof setTimeout>
  return (...args: T) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), ms)
  }
}

const useDebouncedCallback = <T extends unknown[]>(
  callback: (...args: T) => void,
  delay: number
) => {
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  return useMemo(
    () => debounce((...args: T) => callbackRef.current(...args), delay),
    [delay]
  )
}

let callCount = 0

export const Fixed = () => {
  const [query, setQuery] = useState('')
  const [log, setLog] = useState<string[]>([])

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setLog(prev => [...prev, `✓ Búsqueda ejecutada: "${value}"`])
  }, 600)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    callCount++
    const value = e.target.value
    setQuery(value)
    setLog(prev => [...prev.slice(-6), `llamada #${callCount}: "${value}"`])
    debouncedSearch(value)
  }

  return (
    <div style={container}>
      <input
        style={input}
        placeholder="Escribe algo rápido..."
        value={query}
        onChange={handleChange}
      />
      <p style={{ fontSize: '0.78rem', color: '#4ade80' }}>
        El debounce es estable (useMemo). La búsqueda se dispara 600ms después de dejar de escribir.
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
      <pre style={{ fontSize: '0.73rem' }}>{`const useDebouncedCallback = (callback, delay) => {
  const callbackRef = useRef(callback)
  useEffect(() => { callbackRef.current = callback }, [callback])
  return useMemo(
    () => debounce((...args) => callbackRef.current(...args), delay),
    [delay]
  )
}`}</pre>
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '0.75rem' }
const input: React.CSSProperties = { background: '#12121a', border: '1px solid #2a2a3a', borderRadius: 6, padding: '0.5rem 0.75rem', color: '#e8e8f0', fontSize: '0.9rem', width: '100%' }
const logBox: React.CSSProperties = { background: '#12121a', border: '1px solid #2a2a3a', borderRadius: 6, padding: '0.75rem', minHeight: 80, display: 'flex', flexDirection: 'column', gap: 2 }

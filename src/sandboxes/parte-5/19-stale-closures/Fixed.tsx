import { useState, useCallback, useEffect, useRef } from 'react'

export const Fixed = () => {
  const [count, setCount] = useState(0)

  // La ref siempre apunta al count actual
  const countRef = useRef(count)
  useEffect(() => {
    countRef.current = count
  }, [count])

  // useCallback con deps vacías: identidad estable entre renders.
  // Pero no captura count directamente — lee countRef.current en el momento de ejecutar.
  const logCount = useCallback(() => {
    console.log('count:', countRef.current)  // siempre el valor actual
  }, [])

  useEffect(() => {
    const id = setInterval(logCount, 1000)
    return () => clearInterval(id)
  }, [logCount])

  return (
    <div style={container}>
      <div style={row}>
        <button onClick={() => setCount(c => c + 1)} style={btn}>
          count: {count}
        </button>
        <span style={{ fontSize: '0.78rem', color: '#4ade80' }}>
          Abre la consola — el interval logea el valor actual
        </span>
      </div>
      <div style={explain}>
        <p style={{ fontSize: '0.82rem', color: '#86efac' }}>
          La función logCount captura countRef (la ref, no su contenido).
          La ref es un objeto estable; su .current se actualiza en cada render.
          Resultado: identidad estable + acceso siempre al valor más reciente.
        </p>
      </div>
      <pre style={{ fontSize: '0.76rem' }}>{`const countRef = useRef(count)
useEffect(() => { countRef.current = count }, [count])

const logCount = useCallback(() => {
  console.log('count:', countRef.current) // siempre actual
}, []) // deps vacías → identidad estable`}</pre>
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '1rem' }
const btn: React.CSSProperties = { background: '#14532d', color: '#86efac', padding: '0.5rem 1.25rem', fontWeight: 600 }
const explain: React.CSSProperties = { background: '#1e1e2e', border: '1px solid #14532d', borderRadius: 8, padding: '0.875rem' }

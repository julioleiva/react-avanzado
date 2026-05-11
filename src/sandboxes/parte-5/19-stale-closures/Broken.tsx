import { useState, useCallback, useEffect } from 'react'

export const Broken = () => {
  const [count, setCount] = useState(0)

  // useCallback con deps vacías: la función se crea una vez en el render inicial
  // y captura el count de ese render (0). Nunca se actualiza.
  const logCount = useCallback(() => {
    console.log('count:', count)  // siempre logeará 0 — stale closure
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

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
        <span style={{ fontSize: '0.78rem', color: '#f87171' }}>
          Abre la consola — el interval siempre logea 0
        </span>
      </div>
      <div style={explain}>
        <p style={{ fontSize: '0.82rem', color: '#fca5a5' }}>
          Stale closure: logCount capturó count=0 en el mount y nunca se actualizó.
          Aunque count crezca en pantalla, el closure sigue viendo el valor original.
        </p>
      </div>
      <pre style={{ fontSize: '0.76rem' }}>{`const logCount = useCallback(() => {
  console.log('count:', count) // siempre 0
}, []) // deps vacías → closure congelado`}</pre>
    </div>
  )
}

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '1rem' }
const btn: React.CSSProperties = { background: '#3730a3', color: '#e0e7ff', padding: '0.5rem 1.25rem', fontWeight: 600 }
const explain: React.CSSProperties = { background: '#1e1e2e', border: '1px solid #7f1d1d', borderRadius: 8, padding: '0.875rem' }

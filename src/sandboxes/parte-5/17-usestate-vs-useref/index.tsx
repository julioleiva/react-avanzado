import { useState, useRef } from 'react'
import { SandboxWrapper } from '../../../components/SandboxWrapper'

let renderCount = 0

const Demo = ({ mode }: { mode: 'state' | 'ref' }) => {
  renderCount = 0
  return null
}

const StateDemo = () => {
  const [count, setCount] = useState(0)
  renderCount++
  const renders = renderCount

  return (
    <div style={container}>
      <div style={panel}>
        <p style={panelTitle}>useState</p>
        <p style={{ fontSize: '0.85rem' }}>Valor: <strong style={{ color: '#a5b4fc' }}>{count}</strong></p>
        <p style={{ fontSize: '0.85rem' }}>Re-renders: <strong style={{ color: '#fb923c' }}>{renders}</strong></p>
        <button onClick={() => setCount(c => c + 1)} style={btn}>
          Incrementar
        </button>
        <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: 8 }}>
          Cada click provoca un re-render. El valor en pantalla siempre está actualizado.
        </p>
      </div>
    </div>
  )
}

const RefDemo = () => {
  const countRef = useRef(0)
  const [, forceRender] = useState(0)
  let localRenders = useRef(0)
  localRenders.current++

  return (
    <div style={container}>
      <div style={panel}>
        <p style={panelTitle}>useRef</p>
        <p style={{ fontSize: '0.85rem' }}>
          Valor en ref: <strong style={{ color: '#a5b4fc' }}>{countRef.current}</strong>
        </p>
        <p style={{ fontSize: '0.85rem' }}>
          Re-renders: <strong style={{ color: '#fb923c' }}>{localRenders.current}</strong>
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: 8 }}>
          <button
            onClick={() => { countRef.current++ }}
            style={{ ...btn, background: '#3730a3' }}
          >
            Mutar ref (sin render)
          </button>
          <button
            onClick={() => forceRender(n => n + 1)}
            style={{ ...btn, background: '#1e3a5f' }}
          >
            Forzar render
          </button>
        </div>
        <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: 8 }}>
          Muta la ref sin re-render. El valor en pantalla no se actualiza hasta que algo provoque un render.
        </p>
      </div>
    </div>
  )
}

const Broken = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
      Pulsa "Mutar ref" varias veces, luego "Forzar render" — verás el salto en el valor
    </p>
    <StateDemo />
  </div>
)

const Fixed = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
      Compara: useState re-renderiza en cada cambio; useRef acumula sin re-renderizar
    </p>
    <RefDemo />
  </div>
)

export const Sandbox17UseStateVsUseRef = () => (
  <SandboxWrapper
    section="Parte V · §17"
    title="useState vs useRef"
    question="Si mutas ref.current 5 veces sin que nada más provoque un render, ¿cuántos re-renders ocurren? ¿Cuál es el valor que ve el usuario en pantalla durante esas 5 mutaciones?"
    explanation="useRef es un contenedor mutable que no dispara re-renders. El valor cambia síncronamente en memoria, pero la pantalla no se actualiza. useState batchea el cambio y programa un re-render. Usa ref para valores que no afectan la UI (timers, instancias externas, contadores internos)."
    broken={<Broken />}
    fixed={<Fixed />}
  />
)

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '0.75rem' }
const panel: React.CSSProperties = { background: '#1e1e2e', border: '1px solid #3f3f5a', borderRadius: 8, padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }
const panelTitle: React.CSSProperties = { fontSize: '0.8rem', color: '#818cf8', fontWeight: 600, marginBottom: 4 }
const btn: React.CSSProperties = { background: '#14532d', color: '#86efac', padding: '0.4rem 0.875rem', fontWeight: 600, fontSize: '0.8rem', marginTop: 4 }

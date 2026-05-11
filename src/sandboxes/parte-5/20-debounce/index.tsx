import { SandboxWrapper } from '../../../components/SandboxWrapper'
import { Broken } from './Broken'
import { Fixed } from './Fixed'

export const Sandbox20Debounce = () => (
  <SandboxWrapper
    section="Parte V · §20"
    title="Debouncing correcto en React"
    question="Escribe rápido en el input de Broken. ¿Cuántas veces se ejecuta la búsqueda? ¿Por qué el debounce de 600ms no tiene ningún efecto?"
    explanation="debounce() devuelve una función nueva con su propio timer interno. Si se recrea en cada render (como en Broken), cada keystroke crea un debounce distinto, sin timer previo que cancelar — nunca espera. La solución: crear el debounce una sola vez con useMemo, y leer el callback más reciente vía ref para evitar stale closures."
    broken={<Broken />}
    fixed={<Fixed />}
  />
)

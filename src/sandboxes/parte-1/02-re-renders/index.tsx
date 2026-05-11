import { SandboxWrapper } from '../../../components/SandboxWrapper'
import { Broken } from './Broken'
import { Fixed } from './Fixed'

export const Sandbox02ReRenders = () => (
  <SandboxWrapper
    section="Parte I · §2"
    title="Cómo se propagan los re-renders"
    question="El botón actualiza un contador en el componente padre. ExpensiveChild no recibe props ni tiene estado propio. ¿Cuántas veces se renderiza ExpensiveChild al hacer 5 clicks?"
    explanation="El modelo correcto: los re-renders se propagan hacia abajo desde donde vive el estado. Si movemos el contador a su propio componente (Counter), el estado de Counter cambia solo Counter. ExpensiveChild vive al lado de Counter, no dentro, así que no se entera."
    broken={<Broken />}
    fixed={<Fixed />}
  />
)

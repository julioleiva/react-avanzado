import { SandboxWrapper } from '../../../components/SandboxWrapper'
import { Broken } from './Broken'
import { Fixed } from './Fixed'

export const Sandbox15ReglasReactMemo = () => (
  <SandboxWrapper
    section="Parte IV · §15"
    title="React.memo y la referencia estable"
    question="MemoList está envuelta en React.memo. En Broken, ¿por qué se re-renderiza igualmente en cada click? El contenido del array no cambia nunca."
    explanation="React.memo hace comparación superficial (===). Un array literal como ['a', 'b'] crea una referencia nueva en cada render, aunque el contenido sea idéntico. Para que React.memo funcione, la prop debe ser la misma referencia — useMemo garantiza eso mientras las dependencias no cambien."
    broken={<Broken />}
    fixed={<Fixed />}
  />
)

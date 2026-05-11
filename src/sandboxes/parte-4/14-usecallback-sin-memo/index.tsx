import { SandboxWrapper } from '../../../components/SandboxWrapper'
import { Broken } from './Broken'
import { Fixed } from './Fixed'

export const Sandbox14UseCallbackSinMemo = () => (
  <SandboxWrapper
    section="Parte IV · §14"
    title="El anti-patrón: useCallback sin React.memo"
    question="En Broken, el padre usa useCallback para estabilizar onClick. Child no tiene React.memo. ¿Cuántas veces se renderiza Child al pulsar el botón del padre 5 veces?"
    explanation="useCallback preserva la referencia de una función entre renders. Pero eso solo importa si alguien compara esa referencia — y React.memo es quien lo hace. Sin React.memo, Child se re-renderiza siempre que el padre se re-renderice, con o sin useCallback. El hook es trabajo inútil."
    broken={<Broken />}
    fixed={<Fixed />}
  />
)

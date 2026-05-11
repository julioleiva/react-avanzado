import { SandboxWrapper } from '../../../components/SandboxWrapper'
import { Broken } from './Broken'
import { Fixed } from './Fixed'

export const Sandbox05ChildrenAsProps = () => (
  <SandboxWrapper
    section="Parte II · §5"
    title="Children as props"
    question="Cada píxel de scroll actualiza scrollY. En Broken, ¿cuántas veces se re-renderiza SlowList durante un scroll de 100px? ¿Y en Fixed?"
    explanation="Los children se crean en el scope del componente padre, no en el receptor. Cuando el estado de ScrollContainer cambia (scrollY), React re-renderiza ScrollContainer pero los children ya llegaron construidos desde fuera — no se vuelven a crear. Es composición como optimización sin React.memo."
    broken={<Broken />}
    fixed={<Fixed />}
  />
)

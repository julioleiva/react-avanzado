import { SandboxWrapper } from '../../../components/SandboxWrapper'
import { Broken } from './Broken'
import { Fixed } from './Fixed'

export const Sandbox03ElementsVsComponents = () => (
  <SandboxWrapper
    section="Parte I · §3"
    title="Elements vs Components"
    question="SlowComponent tarda ~80ms en ejecutarse. En la versión Broken, ¿cuántas veces se ejecuta SlowComponent al hacer click en Mostrar/Ocultar alternadamente 4 veces?"
    explanation="Escribir <SlowComponent /> crea un objeto descriptor (el Element), no ejecuta la función. React solo ejecuta SlowComponent cuando decide que debe aparecer en el árbol. Si la condición es false, el element existe en memoria pero la función nunca se llama."
    broken={<Broken />}
    fixed={<Fixed />}
  />
)

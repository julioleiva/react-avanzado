import { SandboxWrapper } from '../../../components/SandboxWrapper'
import { Broken } from './Broken'
import { Fixed } from './Fixed'

export const Sandbox10ComponentesAnidados = () => (
  <SandboxWrapper
    section="Parte III · §10"
    title="No definir componentes dentro de componentes"
    question="En Broken: selecciona la Card y luego pulsa el botón de re-render. ¿Qué le pasa al estado de selección? ¿Por qué? Intenta lo mismo en Fixed."
    explanation="Cada render de Page crea una función Card nueva (distinta referencia). React compara el type del elemento anterior con el nuevo: son funciones distintas → desmonta la instancia vieja, monta una nueva, el estado se pierde. Definir Card fuera mantiene la misma referencia: React reutiliza la instancia y el estado persiste."
    broken={<Broken />}
    fixed={<Fixed />}
  />
)

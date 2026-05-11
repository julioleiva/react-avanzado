import { SandboxWrapper } from '../../../components/SandboxWrapper'
import { Broken } from './Broken'
import { Fixed } from './Fixed'

export const Sandbox06ElementsAsProps = () => (
  <SandboxWrapper
    section="Parte II · §6"
    title="Elements as props"
    question="El diseño pide un Button con icono izquierdo rojo pequeño, icono derecho avatar, y estado de carga. ¿Cuántas props necesita la versión Broken vs la versión Fixed para soportar esto?"
    explanation="Pasar elements como props (iconLeft, iconRight) en vez de descriptores de configuración (iconLeftName, iconLeftColor, iconLeftSize) invierte la responsabilidad: quien usa Button decide qué renderizar ahí. Button solo reserva el espacio. La API no crece con las necesidades del diseño."
    broken={<Broken />}
    fixed={<Fixed />}
  />
)

import { SandboxWrapper } from '../../../components/SandboxWrapper'
import { Broken } from './Broken'
import { Fixed } from './Fixed'

export const Sandbox19StaleClosures = () => (
  <SandboxWrapper
    section="Parte V · §19"
    title="Stale closures"
    question="El interval loguea count cada segundo. Incrementa count 5 veces rápido. ¿Qué valor aparece en consola? ¿Por qué el número en pantalla y el de consola son distintos?"
    explanation="useCallback con deps vacías crea la función una vez y la congela sobre el count del primer render (0). La solución: desacoplar identidad de función (estable via useCallback) de acceso al valor actual (via ref). La función captura la ref — un objeto estable — y lee .current en el momento de ejecutar."
    broken={<Broken />}
    fixed={<Fixed />}
  />
)

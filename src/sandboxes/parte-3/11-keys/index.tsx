import { SandboxWrapper } from '../../../components/SandboxWrapper'
import { Broken } from './Broken'
import { Fixed } from './Fixed'

export const Sandbox11Keys = () => (
  <SandboxWrapper
    section="Parte III · §11"
    title="Arrays, keys y reconciliación"
    question="Escribe una nota diferente en cada fila. Luego pulsa 'Añadir al principio' o 'Mezclar'. ¿Las notas siguen a sus items o se quedan en su posición original?"
    explanation="Sin key, React compara elementos por posición. Al insertar al principio, el elemento de la posición 0 tiene los datos del nuevo item pero el estado (la nota) del anterior. Con key={id}, React sabe que el id:1 sigue siendo el id:1 aunque ahora esté en la posición 2 — mueve la instancia entera, estado incluido."
    broken={<Broken />}
    fixed={<Fixed />}
  />
)

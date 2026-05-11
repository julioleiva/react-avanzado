# React Avanzado — Sandboxes de diagnóstico

Colección de sandboxes interactivos para estudiar los patrones más críticos (y los errores más comunes) del React moderno. Cada sandbox presenta un problema real, una pregunta de diagnóstico y el contraste directo entre la versión rota y la versión correcta.

## Estructura general

La aplicación es una SPA construida con **React 18 + TypeScript + Vite** y navegación cliente con **React Router v6**. La barra lateral organiza los sandboxes por tema; al seleccionar uno se carga una vista con:

- Una **pregunta de apertura** que te obliga a predecir el comportamiento antes de verlo.
- Un toggle **Broken / Fixed** para alternar entre la implementación incorrecta y la correcta.
- Una **explicación** que se muestra al activar el modo Fixed.

```
src/
├── App.tsx                        # Enrutador principal + sidebar
├── components/
│   └── SandboxWrapper.tsx         # Layout compartido: pregunta, toggle, demo, explicación
└── sandboxes/
    ├── parte-1/                   # Modelo de renderizado
    ├── parte-2/                   # Composición
    ├── parte-3/                   # Reconciliación
    ├── parte-4/                   # Memoización
    └── parte-5/                   # Estado y closures
```

Cada carpeta de sandbox contiene tres archivos: `index.tsx` (metadatos + pregunta), `Broken.tsx` y `Fixed.tsx`.

---

## Parte I — Modelo de renderizado

### §2 · Cómo se propagan los re-renders

**Pregunta:** El botón actualiza un contador en el componente padre. `ExpensiveChild` no recibe props ni tiene estado propio. ¿Cuántas veces se renderiza al hacer 5 clicks?

**Problema:** El estado vive en el padre, por lo que cualquier cambio re-renderiza todo el subárbol, incluidos hijos que no dependen de ese estado.

**Solución:** Mover el estado a su propio componente (`Counter`) y colocar `ExpensiveChild` como hermano, no como hijo. Los re-renders bajan desde donde vive el estado; un hermano no se entera.

---

### §3 · Elements vs Components

**Pregunta:** ¿Cuál es la diferencia entre pasar `<Component />` y pasar `Component` como prop? ¿Cuándo importa?

**Problema:** Pasar una referencia al tipo de componente (función) en lugar de un elemento React congelado provoca que React destruya y recree el DOM en cada render del padre, perdiendo estado interno del hijo.

**Solución:** Pasar el elemento ya instanciado (`<Component />`) para que React conserve la identidad entre renders y pueda hacer reconciliación incremental.

---

## Parte II — Composición

### §5 · Children as props

**Pregunta:** El padre re-renderiza por su propio estado. `children` contiene un componente sin estado propio. ¿Se re-renderiza ese hijo?

**Problema:** Cuando el componente que envuelve a `children` actualiza su estado, React re-renderiza todo, incluyendo a los hijos pasados como `children`.

**Solución:** Los elementos pasados como `children` son evaluados en el componente que los define, no en el que los recibe. Si el padre que llama no cambia, los `children` tampoco cambian, y React puede evitar el re-render.

---

### §6 · Elements as props

**Pregunta:** Pasar componentes como props arbitrarias (no `children`) — ¿el comportamiento de re-render es el mismo que con `children`?

**Problema:** Crear elementos JSX dentro del render del padre que cambia genera nuevas referencias en cada render, forzando la re-renderización del hijo receptor.

**Solución:** Igual que con `children`, definir el elemento en un componente que no cambia de estado garantiza que la referencia sea estable y React pueda bailar fuera del re-render.

---

## Parte III — Reconciliación

### §10 · Componentes anidados

**Pregunta:** ¿Qué le ocurre al estado de un componente hijo cuando su definición está dentro del render del padre?

**Problema:** Definir un componente (con `function` o `const`) dentro del cuerpo de otro componente crea un tipo nuevo en cada render. React no puede reconciliar tipos distintos y destruye + recrea el DOM, perdiendo el estado interno y causando parpadeos.

**Solución:** Definir siempre los componentes fuera del scope de render. Si necesitan datos del padre, se los pasas como props.

---

### §11 · Keys

**Pregunta:** Tienes una lista de ítems que el usuario puede reordenar. Usas el índice del array como `key`. ¿Qué problema provoca esto?

**Problema:** React usa la `key` para identificar qué elemento del DOM corresponde a qué ítem lógico. Al usar el índice, al mover ítems React reutiliza los nodos existentes emparejándolos por posición, corrompiendo el estado asociado a cada nodo.

**Solución:** Usar identificadores estables y únicos del dato (un `id` del backend, un UUID generado al crear el ítem) como `key`, nunca el índice del array.

---

## Parte IV — Memoización

### §14 · useCallback sin React.memo

**Pregunta:** El padre usa `useCallback` para estabilizar `onClick`. El hijo no tiene `React.memo`. ¿Cuántas veces se renderiza el hijo al pulsar el botón 5 veces?

**Problema:** `useCallback` preserva la referencia de una función entre renders. Pero esa estabilidad solo tiene valor si alguien *compara* esa referencia — y ese alguien es `React.memo`. Sin él, el hijo se re-renderiza siempre que el padre lo haga, independientemente de si la función cambió. El `useCallback` es trabajo inútil.

**Solución:** `useCallback` y `React.memo` son un binomio. `React.memo` evita el re-render si las props no cambiaron; `useCallback` asegura que la función-prop no cambie de referencia. Sin ambos, ninguno funciona.

---

### §15 · Reglas de React.memo

**Pregunta:** Tienes un hijo con `React.memo`. El padre le pasa un objeto literal como prop. ¿Se evita el re-render?

**Problema:** `React.memo` hace una comparación superficial (*shallow equality*). Un objeto literal creado en el render del padre (`{ value: 42 }`) es una referencia nueva en cada render, aunque sus valores no cambien. La comparación falla y el hijo se re-renderiza de todas formas.

**Solución:** Estabilizar los objetos y arrays pasados como props con `useMemo` (o extraerlos a constantes externas al componente si son estáticos). Solo entonces `React.memo` puede hacer su trabajo.

---

## Parte V — Estado y closures

### §17 · useState vs useRef

**Pregunta:** ¿Cuándo usas `useState` y cuándo `useRef`? ¿Qué pasa si guardas en ref algo que debería estar en state (o viceversa)?

**Concepto:** `useState` dispara un re-render cuando cambia; `useRef` no. Usar `ref` para datos que condicionan la UI genera vistas desactualizadas. Usar `state` para valores que solo se leen internamente (sin necesitar renderizar) provoca re-renders innecesarios.

---

### §19 · Stale closures

**Pregunta:** Un intervalo loguea `count` cada segundo. Incrementas `count` 5 veces rápido. ¿Qué valor aparece en consola? ¿Por qué difiere del número en pantalla?

**Problema:** `useCallback` con dependencias vacías (`[]`) crea la función una sola vez y la "congela" sobre el valor de `count` del primer render (`0`). Aunque el estado cambia y la UI se actualiza, el intervalo sigue leyendo el valor capturado en la closure original.

**Solución:** Desacoplar la *identidad* de la función (estable via `useCallback`) del *acceso al valor actual* (via `useRef`). La función captura la ref — un objeto estable — y lee `.current` en el momento exacto de ejecutarse, obteniendo siempre el valor más reciente sin romper la estabilidad de la referencia.

---

### §20 · Debounce

**Pregunta:** Implementas debounce en un input con `useCallback`. ¿Qué ocurre si las dependencias del callback cambian en cada keystroke?

**Problema:** Si el callback debounced se recrea en cada render (porque sus dependencias cambian), el debounce nunca llega a cumplirse: cada pulsación genera una nueva función y reinicia el timer.

**Solución:** Usar el patrón ref-para-valor-actual: el callback debounced tiene dependencias vacías (referencia estable) y accede al valor más reciente a través de una ref que se actualiza en cada render con `useEffect` o directamente en el cuerpo del componente.

---

## Stack técnico

| Herramienta | Versión | Rol |
|---|---|---|
| React | 18.3 | UI y modelo de renderizado |
| TypeScript | 5.6 | Tipado estático |
| Vite | 5.4 | Bundler y dev server |
| React Router | 6.28 | Navegación SPA cliente |

## Arrancar el proyecto

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

```bash
npm run build    # Build de producción
npm run preview  # Preview del build
```

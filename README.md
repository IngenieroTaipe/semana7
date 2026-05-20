# 🖥️ Portfolio Dev — Práctica React Hooks

> SPA de portafolio académico para Ingeniería de Sistemas, construida con **Vite + React** como aplicación práctica de los hooks nativos de React.

---

## 🚀 Instalación y ejecución

```bash
npm install
npm run dev
# Abre http://localhost:5173
```

---

## 📁 Estructura del proyecto

```
src/
├── context/
│   └── ThemeContext.jsx     # useContext — Paso 3
├── hooks/
│   ├── useFetch.js          # Hook personalizado — Paso 5
│   └── useDebounce.js       # Hook personalizado — Paso 5
├── reducers/
│   └── filterReducer.js     # useReducer — Paso 6
├── data/
│   └── courses.js           # Datos estáticos (cursos, skills)
├── components/
│   ├── layout/Navbar.jsx    # useRef — Paso 4
│   └── ui/CourseCard.jsx    # memo() — Paso 4
├── pages/
│   ├── Hero.jsx
│   ├── Courses.jsx          # useMemo, useCallback, useRef, useReducer
│   ├── Skills.jsx           # useMemo
│   ├── Projects.jsx
│   └── Footer.jsx
├── main.jsx                 # StrictMode — Paso 1
└── App.jsx                  # ThemeProvider — Paso 3
```

---

## 📚 Teoría aplicada por Paso

---

### ✅ Paso 1 — Ciclo de Render y StrictMode

**¿Qué dispara un re-render?**
- Un cambio en `useState` o `useReducer` dentro del componente.
- Un cambio en las props recibidas desde el padre.
- El re-render del componente padre (aunque las props no cambien, a menos que se use `memo()`).

**Batch Updates:** React agrupa múltiples `setState` en un solo re-render para optimizar. En React 18 esto ocurre incluso en eventos asíncronos.

**StrictMode** (activado en `main.jsx`):
- En desarrollo, invoca dos veces los render functions y los efectos para detectar side effects impuros.
- Ayuda a identificar renders inesperados usando React DevTools → pestaña **Profiler**.

```jsx
// main.jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

---

### ✅ Paso 2 — useEffect + AbortController (useFetch)

**Side effects** son operaciones que ocurren fuera del flujo de render: fetch de APIs, suscripciones, timers, manipulación del DOM.

**Array de dependencias:**
- `[]` — se ejecuta solo una vez (montaje).
- `[url]` — se re-ejecuta cuando `url` cambia.
- sin array — se ejecuta después de cada render (peligroso).

**Memory leak sin cleanup:** si el componente se desmonta mientras hay un fetch pendiente y se intenta `setState`, React lanza un warning. La solución es `AbortController`.

```js
// hooks/useFetch.js
useEffect(() => {
  const controller = new AbortController()

  const fetchData = async () => {
    try {
      const res = await fetch(url, { signal: controller.signal })
      const json = await res.json()
      setData(json)
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message)
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }

  fetchData()

  // Función de limpieza: cancela el fetch si el componente se desmonta
  return () => controller.abort()
}, [url])
```

**async/await vs .then():** `async/await` mejora la legibilidad y el manejo de errores. No se puede poner `async` directamente en `useEffect`, por eso se define la función interna `fetchData`.

---

### ✅ Paso 3 — useContext (ThemeContext)

**Problema del prop drilling:** pasar props a través de múltiples niveles de componentes que no las necesitan, solo para que lleguen a un hijo lejano.

**Solución:** Context API.

```jsx
// context/ThemeContext.jsx
export const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true)
  const toggleTheme = useCallback(() => { ... }, [])

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Consumo en cualquier componente sin props intermedias:
export function useTheme() {
  return useContext(ThemeContext)
}
```

**Costo de performance:** todos los componentes que consumen un contexto se re-renderizan cuando el valor del contexto cambia. Por eso el `value` del Provider debe ser estable (usar `useMemo` o `useCallback` para sus miembros).

---

### ✅ Paso 4 — useMemo, useCallback, useRef

#### useMemo
Memoriza el **resultado** de un cálculo pesado. Solo recalcula cuando las dependencias cambian.

```js
// pages/Courses.jsx
const filteredCourses = useMemo(() => {
  // Filtrado + ordenamiento de cursos
  return LOCAL_COURSES
    .filter(/* categoría, estado, búsqueda */)
    .sort(/* sortBy */)
}, [filters.category, filters.showOnly, filters.sortBy, debouncedSearch])
```

⚠️ **Over-optimization:** no memorizar todo. `useMemo` tiene costo de memoria. Usarlo cuando el cálculo es realmente costoso o cuando la referencia del objeto importa.

#### useCallback
Memoriza la **referencia de una función**. Útil cuando la función se pasa como prop a componentes memorizados (`memo()`).

```js
const handleSearch = useCallback((e) => {
  dispatch({ type: FILTER_ACTIONS.SET_SEARCH, payload: e.target.value })
}, []) // Sin dependencias porque dispatch es estable
```

**Referential equality:** en JavaScript, `{} !== {}` y `() => {} !== () => {}`. Sin `useCallback`, cada render crea una nueva referencia de función → rompe `memo()` en componentes hijos.

#### useRef
Retiene un valor mutable entre renders **sin causar re-render**. También accede a nodos del DOM.

```js
const searchRef = useRef(null)

useEffect(() => {
  searchRef.current?.focus() // Focus directo al DOM sin setState
}, [])

// En JSX:
<input ref={searchRef} ... />
```

**useRef vs useState:** `useRef` no dispara re-render al cambiar `.current`. Ideal para: referencias al DOM, valores que no afectan la UI, almacenar IDs de timers.

---

### ✅ Paso 5 — Hooks Personalizados

**Reglas de Hooks:**
1. Solo llamarlos en el nivel superior (no dentro de if/for/funciones anidadas).
2. Solo llamarlos desde componentes funcionales o desde otros Hooks.

**useFetch** encapsula `useEffect` + `useState` + `AbortController`:

```js
// Reutilizable en cualquier componente:
const { data, loading, error } = useFetch('https://api.example.com/data')
```

**useDebounce** encapsula `useEffect` + `useState` + `setTimeout`:

```js
const debouncedSearch = useDebounce(filters.search, 250)
// Solo actualiza el valor 250ms después de que el usuario deja de escribir
```

**Ventaja de composición:** en lugar de duplicar lógica en cada componente que hace fetch, la encapsulamos una vez y la reutilizamos. Es el principio **Composition over Inheritance** aplicado a React.

---

### ✅ Paso 6 — useReducer

Alternativa a `useState` para estado complejo con múltiples sub-estados relacionados.

```js
// reducers/filterReducer.js
export function filterReducer(state, action) {
  switch (action.type) {
    case 'SET_SEARCH':   return { ...state, search: action.payload }
    case 'SET_CATEGORY': return { ...state, category: action.payload }
    case 'RESET':        return INITIAL_STATE
    default:             return state
  }
}

// En el componente:
const [filters, dispatch] = useReducer(filterReducer, INITIAL_STATE)
dispatch({ type: 'SET_SEARCH', payload: 'algoritmos' })
```

**¿Cuándo useReducer vs useState?**
- `useState`: estado simple, independiente (un contador, un booleano).
- `useReducer`: múltiples valores que cambian juntos, transiciones de estado predecibles, lógica de actualización compleja.

---

## 🔍 Validación con React DevTools Profiler

1. Instalar la extensión **React Developer Tools** en el navegador.
2. Abrir DevTools → pestaña **Profiler**.
3. Click en ⏺ **Record**, interactuar con los filtros, click en ⏹ **Stop**.
4. Observar:
   - Qué componentes se re-renderizan al escribir en el search (solo `Courses`, no `Navbar` gracias al contexto estable).
   - `CourseCard` no se re-renderiza si sus props no cambian (gracias a `memo()`).
   - Los renders son rápidos gracias a `useMemo` en el filtrado.

---

## 🛠️ Tecnologías

| Herramienta | Versión | Uso |
|-------------|---------|-----|
| Vite        | 5.x     | Build tool, dev server |
| React       | 18.x    | UI library |
| Node.js     | ≥20.x   | Runtime |
| Google Fonts | —      | JetBrains Mono + Syne |
| jsonplaceholder | — | API pública para demo de useFetch |

---

## 📋 Checklist de la práctica

- [x] **Paso 1** — `StrictMode` en `main.jsx`, ciclo de render identificado
- [x] **Paso 2** — `useEffect` async/await + `AbortController` en `useFetch.js`
- [x] **Paso 3** — `useContext` para tema global en `ThemeContext.jsx`
- [x] **Paso 4** — `useMemo` (filtrado), `useCallback` (handlers), `useRef` (input focus)
- [x] **Paso 5** — Hooks personalizados: `useFetch`, `useDebounce`
- [x] **Paso 6** — `useReducer` para estado de filtros en `filterReducer.js`
- [x] **Extra** — `memo()` en `CourseCard` para evitar re-renders innecesarios


import { createContext, useContext, useState, useCallback } from 'react'

// Concepto Clave (Paso 3): Context API evita prop drilling
// En lugar de pasar theme -> App -> Navbar -> Button, cualquier componente
// puede consumirlo directamente con useTheme()

export const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true)

  // useCallback: estabiliza la referencia de toggleTheme entre renders
  // (Concepto Paso 4: referential equality)
  const toggleTheme = useCallback(() => {
    setIsDark(prev => {
      const next = !prev
      // Efecto DOM directo via class en body
      document.body.classList.toggle('light-theme', !next)
      return next
    })
  }, [])

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Hook personalizado para consumir el contexto con validación
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme debe usarse dentro de ThemeProvider')
  return ctx
}

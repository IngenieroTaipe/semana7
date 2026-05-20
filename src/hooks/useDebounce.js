import { useState, useEffect } from 'react'

// Hook personalizado de debounce: retrasa actualizar el valor hasta que
// el usuario deja de escribir. Evita re-renders/fetches por cada keystroke.

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    // Cleanup: cancela el timer si value cambia antes de que expire
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

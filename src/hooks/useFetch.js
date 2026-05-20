import { useState, useEffect } from 'react'

// Concepto Clave (Paso 2 + 5): useEffect con AbortController para cancelar
// la petición si el componente se desmonta (evita memory leaks).
// Encapsulado en Hook Personalizado para reutilización (Paso 5).

export function useFetch(url) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    if (!url) return

    // AbortController: permite cancelar fetch si el componente se desmonta
    const controller = new AbortController()
    const signal = controller.signal

    setLoading(true)
    setError(null)

    const fetchData = async () => {
      try {
        const res = await fetch(url, { signal })

        if (!res.ok) throw new Error(`HTTP error: ${res.status}`)

        const json = await res.json()
        setData(json)
      } catch (err) {
        // AbortError es esperado, no es un error real
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        // Solo actualizamos si no fue abortado
        if (!signal.aborted) setLoading(false)
      }
    }

    fetchData()

    // Función de limpieza: se ejecuta cuando el componente se desmonta
    // o cuando url cambia → cancela la petición pendiente
    return () => controller.abort()
  }, [url]) // Array de dependencias: re-ejecuta solo si url cambia

  return { data, loading, error }
}

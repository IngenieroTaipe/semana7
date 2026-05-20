import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// StrictMode: activa double-invoke en dev para detectar side effects impuros
// Concepto Clave (Paso 1): render cycle, ayuda a identificar renders inesperados
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// App.jsx — raíz de la SPA
// Concepto Clave (Paso 3): ThemeProvider envuelve toda la app →
// cualquier componente puede acceder al tema sin prop drilling

import { ThemeProvider } from './context/ThemeContext'
import Navbar   from './components/layout/Navbar'
import Hero     from './pages/Hero'
import Courses  from './pages/Courses'
import Skills   from './pages/Skills'
import Projects from './pages/Projects'
import Footer   from './pages/Footer'
import './App.css'

export default function App() {
  return (
    // ThemeProvider: patrón Provider de Context API
    // isDark y toggleTheme disponibles en todo el árbol sin props
    <ThemeProvider>
      <div className="app">
        <Navbar />
        <main>
          <Hero />
          <Courses />
          <Skills />
          <Projects />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

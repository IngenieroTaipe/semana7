import { useRef, useCallback } from 'react'
import { useTheme } from '../../context/ThemeContext'
import './Navbar.css'

// Concepto: useRef para el menú móvil sin causar re-render al abrir/cerrar
// useCallback del toggleTheme viene del contexto (ya estabilizado)

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  // useRef: referencia al checkbox del menú hamburguesa
  // Manipular el DOM directo sin setState → sin re-render (Paso 4)
  const menuRef = useRef(null)

  const closeMenu = useCallback(() => {
    if (menuRef.current) menuRef.current.checked = false
  }, [])

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#hero" className="navbar-logo">
          <span className="logo-bracket mono">[</span>
          <span className="logo-name">dev.portfolio</span>
          <span className="logo-bracket mono">]</span>
          <span className="logo-cursor mono">▮</span>
        </a>

        <div className="navbar-links">
          {[
            ['#about',    '~$ about'],
            ['#courses',  '~$ cursos'],
            ['#skills',   '~$ skills'],
            ['#projects', '~$ proyectos'],
          ].map(([href, label]) => (
            <a key={href} href={href} className="nav-link mono" onClick={closeMenu}>
              {label}
            </a>
          ))}
        </div>

        <div className="navbar-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
            title={isDark ? 'Modo claro' : 'Modo oscuro'}
          >
            <span className="mono">{isDark ? '☀' : '◐'}</span>
          </button>
        </div>

        {/* Menú hamburguesa mobile via checkbox (sin JS adicional) */}
        <input type="checkbox" id="menu-toggle" ref={menuRef} className="menu-checkbox" />
        <label htmlFor="menu-toggle" className="hamburger" aria-label="Menú">
          <span/><span/><span/>
        </label>

        <div className="mobile-menu">
          {[['#about','about'],['#courses','cursos'],['#skills','skills'],['#projects','proyectos']].map(([href,label])=>(
            <a key={href} href={href} className="mobile-link mono" onClick={closeMenu}>
              ~$ {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

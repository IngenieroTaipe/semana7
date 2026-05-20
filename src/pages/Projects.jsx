import './Projects.css'

const PROJECTS = [
  {
    id: 1, title: 'Compilador MiniC',
    desc: 'Implementación de un compilador para un subconjunto de C. Análisis léxico (Flex), sintáctico (Bison) y generación de código de tres direcciones.',
    tags: ['C', 'Flex', 'Bison', 'Compiladores'],
    status: 'completado', highlight: 'var(--accent-green)',
    links: { github: '#', demo: null },
  },
  {
    id: 2, title: 'Sistema de Inventarios REST',
    desc: 'API RESTful con Node.js + Express + PostgreSQL. Autenticación JWT, documentación Swagger, despliegue en Docker.',
    tags: ['Node.js', 'Express', 'PostgreSQL', 'Docker'],
    status: 'completado', highlight: 'var(--accent-cyan)',
    links: { github: '#', demo: '#' },
  },
  {
    id: 3, title: 'Clasificador de Imágenes CNN',
    desc: 'Red neuronal convolucional con TensorFlow/Keras para clasificación de 10 categorías. Accuracy 94% sobre CIFAR-10.',
    tags: ['Python', 'TensorFlow', 'CNN', 'ML'],
    status: 'completado', highlight: 'var(--accent-purple)',
    links: { github: '#', demo: null },
  },
  {
    id: 4, title: 'Portfolio React (este)',
    desc: 'SPA construida con Vite + React. Aplica todos los Hooks nativos: useEffect, useContext, useMemo, useCallback, useRef, useReducer + Hooks personalizados.',
    tags: ['React', 'Vite', 'Hooks', 'Context API'],
    status: 'en_curso', highlight: 'var(--accent-orange)',
    links: { github: '#', demo: '#' },
  },
]

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-header">
        <span className="section-tag mono">~$ git log --oneline</span>
        <h2 className="section-title">
          Proyectos <span className="accent">Destacados</span>
        </h2>
        <p className="section-sub">Trabajos académicos y personales</p>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((p, i) => (
          <article
            key={p.id}
            className="project-card fade-in-up"
            style={{ animationDelay: `${i * 0.08}s`, '--ph': p.highlight }}
          >
            <div className="proj-header">
              <span className="proj-idx mono">{String(i+1).padStart(2,'0')}</span>
              <span className={`proj-status mono status-${p.status}`}>
                {p.status === 'completado' ? '✓ merged' : '◉ dev'}
              </span>
            </div>
            <h3 className="proj-title">{p.title}</h3>
            <p className="proj-desc">{p.desc}</p>
            <div className="proj-tags">
              {p.tags.map(t => <span key={t} className="proj-tag mono">{t}</span>)}
            </div>
            <div className="proj-links">
              <a href={p.links.github} className="proj-link mono">⌥ GitHub</a>
              {p.links.demo && <a href={p.links.demo} className="proj-link mono">↗ Demo</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

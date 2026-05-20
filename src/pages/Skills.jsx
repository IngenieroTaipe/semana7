import { useMemo } from 'react'
import { SKILLS } from '../data/courses'
import './Skills.css'

// useMemo para agrupar skills por categoría (operación costosa si hubiera muchas)
export default function Skills() {
  const grouped = useMemo(() => {
    return SKILLS.reduce((acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = []
      acc[skill.category].push(skill)
      return acc
    }, {})
  }, []) // Sin dependencias: los datos son estáticos

  const catColors = {
    'Lenguajes':      'var(--accent-green)',
    'Frameworks':     'var(--accent-cyan)',
    'Bases de Datos': 'var(--accent-purple)',
    'DevOps':         'var(--accent-orange)',
  }

  return (
    <section className="skills-section" id="skills">
      <div className="section-header">
        <span className="section-tag mono">~$ ./skills --list</span>
        <h2 className="section-title">Stack <span className="accent">Tecnológico</span></h2>
        <p className="section-sub">Herramientas y tecnologías del ciclo formativo</p>
      </div>

      <div className="skills-grid">
        {Object.entries(grouped).map(([cat, items]) => (
          <div key={cat} className="skill-group">
            <h3 className="group-title mono" style={{ color: catColors[cat] }}>
              // {cat}
            </h3>
            <div className="skill-list">
              {items.map(skill => (
                <div key={skill.name} className="skill-row">
                  <div className="skill-name-row">
                    <span className="skill-name mono">{skill.name}</span>
                    <span className="skill-pct mono" style={{ color: catColors[cat] }}>
                      {skill.level}%
                    </span>
                  </div>
                  <div className="skill-bar-bg">
                    <div
                      className="skill-bar-fill"
                      style={{
                        width: `${skill.level}%`,
                        background: catColors[cat],
                        boxShadow: `0 0 8px ${catColors[cat]}60`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

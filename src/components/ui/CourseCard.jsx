import { memo } from 'react'
import './CourseCard.css'

// memo() evita re-render si las props no cambiaron
// Concepto Clave (Paso 4): memoization a nivel de componente

const CourseCard = memo(function CourseCard({ course, index }) {
  const gradeColor =
    course.grade >= 18 ? 'var(--accent-green)' :
    course.grade >= 15 ? 'var(--accent-cyan)' :
    course.grade       ? 'var(--accent-orange)' : 'var(--text-muted)'

  return (
    <article
      className="course-card fade-in-up"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <div className="card-top">
        <span className="card-icon">{course.icon}</span>
        <div className="card-meta">
          <span className="card-sem mono">SEM {course.semester}</span>
          <span className={`card-status status-${course.status}`}>
            {course.status === 'completado' ? '✓ OK' : '◉ Live'}
          </span>
        </div>
      </div>

      <h3 className="card-title">{course.title}</h3>
      <p className="card-desc">{course.desc}</p>

      <div className="card-tags">
        {course.tags.map(t => (
          <span key={t} className="tag mono">{t}</span>
        ))}
      </div>

      <div className="card-footer">
        <span className="card-credits mono">{course.credits} créditos</span>
        {course.grade
          ? <span className="card-grade mono" style={{ color: gradeColor }}>{course.grade}/20</span>
          : <span className="card-grade mono" style={{ color: 'var(--text-muted)' }}>En curso</span>
        }
      </div>
    </article>
  )
})

export default CourseCard

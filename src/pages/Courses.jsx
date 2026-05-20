import { useReducer, useMemo, useCallback, useRef, useEffect } from 'react'
import { filterReducer, INITIAL_STATE, FILTER_ACTIONS } from '../reducers/filterReducer'
import { useFetch } from '../hooks/useFetch'
import { useDebounce } from '../hooks/useDebounce'
import { LOCAL_COURSES, CATEGORIES } from '../data/courses'
import CourseCard from '../components/ui/CourseCard'
import './Courses.css'

// URL pública para practicar el fetch (datos extra de demostración)
const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=3'

export default function Courses() {
  // ── Paso 6: useReducer para estado de filtros ──────────────────────────────
  const [filters, dispatch] = useReducer(filterReducer, INITIAL_STATE)

  // ── Paso 5: Hook personalizado useFetch con AbortController ───────────────
  const { data: apiPosts, loading, error } = useFetch(API_URL)

  // ── Paso 4: useRef para focus del input sin causar re-render ──────────────
  const searchRef = useRef(null)

  // Debounce del texto de búsqueda para no filtrar en cada keystroke
  const debouncedSearch = useDebounce(filters.search, 250)

  // Focus automático al montar (useRef + useEffect, sin useState) ─ Paso 4
  useEffect(() => {
    const timer = setTimeout(() => {
      searchRef.current?.focus()
    }, 600)
    return () => clearTimeout(timer)
  }, [])

  // ── Paso 4: useCallback para estabilizar handlers ─────────────────────────
  const handleSearch = useCallback((e) => {
    dispatch({ type: FILTER_ACTIONS.SET_SEARCH, payload: e.target.value })
  }, [])

  const handleCategory = useCallback((cat) => {
    dispatch({ type: FILTER_ACTIONS.SET_CATEGORY, payload: cat })
  }, [])

  const handleSort = useCallback((e) => {
    dispatch({ type: FILTER_ACTIONS.SET_SORT, payload: e.target.value })
  }, [])

  const handleStatus = useCallback((e) => {
    dispatch({ type: FILTER_ACTIONS.SET_STATUS, payload: e.target.value })
  }, [])

  const handleReset = useCallback(() => {
    dispatch({ type: FILTER_ACTIONS.RESET })
    searchRef.current?.focus()
  }, [])

  // ── Paso 4: useMemo para el filtrado pesado ───────────────────────────────
  // Solo recalcula cuando cambian los filtros o los datos
  const filteredCourses = useMemo(() => {
    let result = [...LOCAL_COURSES]

    // Filtro por categoría
    if (filters.category !== 'Todos') {
      result = result.filter(c => c.category === filters.category)
    }

    // Filtro por estado
    if (filters.showOnly !== 'all') {
      result = result.filter(c => c.status === filters.showOnly)
    }

    // Filtro por texto (debounced)
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase()
      result = result.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q)  ||
        c.tags.some(t => t.toLowerCase().includes(q))
      )
    }

    // Ordenamiento
    result.sort((a, b) => {
      if (filters.sortBy === 'grade') {
        return (b.grade ?? 0) - (a.grade ?? 0)
      }
      if (filters.sortBy === 'title') {
        return a.title.localeCompare(b.title)
      }
      return a.semester - b.semester
    })

    return result
  }, [filters.category, filters.showOnly, filters.sortBy, debouncedSearch])

  // Stats con useMemo ─────────────────────────────────────────────────────────
  const stats = useMemo(() => ({
    total:      LOCAL_COURSES.length,
    completado: LOCAL_COURSES.filter(c => c.status === 'completado').length,
    enCurso:    LOCAL_COURSES.filter(c => c.status === 'en_curso').length,
    avgGrade:   (LOCAL_COURSES.filter(c=>c.grade).reduce((s,c)=>s+c.grade,0) /
                 LOCAL_COURSES.filter(c=>c.grade).length).toFixed(1),
  }), [])

  return (
    <section className="courses-section" id="courses">
      <div className="section-header">
        <span className="section-tag mono">~$ ls cursos/</span>
        <h2 className="section-title">
          Malla <span className="accent">Curricular</span>
        </h2>
        <p className="section-sub">
          Cursos completados y en progreso — Ingeniería de Sistemas
        </p>
      </div>

      {/* Stats */}
      <div className="stats-row">
        {[
          { label: 'Total cursos',     value: stats.total },
          { label: 'Completados',      value: stats.completado },
          { label: 'En curso',         value: stats.enCurso },
          { label: 'Promedio',         value: `${stats.avgGrade}/20` },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <span className="stat-value mono accent">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <div className="filters-bar">
        <div className="search-wrapper">
          <span className="search-icon mono">⌕</span>
          <input
            ref={searchRef}         /* useRef: foco sin re-render */
            type="text"
            placeholder="Buscar curso, tag..."
            value={filters.search}
            onChange={handleSearch} /* useCallback: referencia estable */
            className="search-input mono"
          />
          {filters.search && (
            <button className="search-clear mono" onClick={()=>dispatch({type:FILTER_ACTIONS.SET_SEARCH, payload:''})}>×</button>
          )}
        </div>

        <div className="cats-list">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`cat-btn mono ${filters.category === cat ? 'active' : ''}`}
              onClick={() => handleCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="filter-controls">
          <select value={filters.sortBy} onChange={handleSort} className="filter-select mono">
            <option value="semester">Semestre ↑</option>
            <option value="grade">Nota ↓</option>
            <option value="title">A → Z</option>
          </select>

          <select value={filters.showOnly} onChange={handleStatus} className="filter-select mono">
            <option value="all">Todos</option>
            <option value="completado">Completados</option>
            <option value="en_curso">En curso</option>
          </select>

          {(filters.category !== 'Todos' || filters.search || filters.showOnly !== 'all') && (
            <button className="reset-btn mono" onClick={handleReset}>↺ Reset</button>
          )}
        </div>
      </div>

      {/* Resultados */}
      <div className="results-bar mono">
        <span>{filteredCourses.length} curso{filteredCourses.length !== 1 ? 's' : ''} encontrado{filteredCourses.length !== 1 ? 's' : ''}</span>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="courses-grid">
          {filteredCourses.map((c, i) => (
            <CourseCard key={c.id} course={c} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty-state mono">
          <span>// Sin resultados para "{filters.search || filters.category}"</span>
          <button onClick={handleReset} className="empty-btn">↺ Limpiar filtros</button>
        </div>
      )}

      {/* Sección API fetch (Paso 2): muestra datos de jsonplaceholder */}
      <div className="api-demo">
        <h3 className="api-title mono">
          <span className="t-prompt">$ </span>fetch API externa
          {loading && <span className="loading-dot">...</span>}
        </h3>
        {error && <p className="api-error mono">// Error: {error}</p>}
        {!loading && !error && apiPosts && (
          <div className="api-cards">
            {apiPosts.slice(0, 3).map(post => (
              <div key={post.id} className="api-card">
                <span className="api-id mono">#{post.id}</span>
                <p className="api-post-title">{post.title}</p>
                <p className="api-body">{post.body.slice(0, 80)}…</p>
              </div>
            ))}
          </div>
        )}
        <p className="api-note mono">
          // useFetch hook con AbortController — limpieza automática al desmontar
        </p>
      </div>
    </section>
  )
}

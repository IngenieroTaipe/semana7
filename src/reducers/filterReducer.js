// Concepto Clave (Paso 6): useReducer para estado complejo con múltiples
// sub-estados relacionados. Mejor que múltiples useState dispersos.

export const INITIAL_STATE = {
  search: '',
  category: 'Todos',
  sortBy: 'semester',  // 'semester' | 'grade' | 'title'
  showOnly: 'all',     // 'all' | 'completado' | 'en_curso'
}

export const FILTER_ACTIONS = {
  SET_SEARCH:   'SET_SEARCH',
  SET_CATEGORY: 'SET_CATEGORY',
  SET_SORT:     'SET_SORT',
  SET_STATUS:   'SET_STATUS',
  RESET:        'RESET',
}

export function filterReducer(state, action) {
  switch (action.type) {
    case FILTER_ACTIONS.SET_SEARCH:
      return { ...state, search: action.payload }
    case FILTER_ACTIONS.SET_CATEGORY:
      return { ...state, category: action.payload }
    case FILTER_ACTIONS.SET_SORT:
      return { ...state, sortBy: action.payload }
    case FILTER_ACTIONS.SET_STATUS:
      return { ...state, showOnly: action.payload }
    case FILTER_ACTIONS.RESET:
      return INITIAL_STATE
    default:
      return state
  }
}

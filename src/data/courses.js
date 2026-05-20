// Datos simulados de cursos de Ingeniería de Sistemas
// En el useEffect se hará fetch a una API pública (jsonplaceholder) para simular
// la carga async y practicar AbortController

export const CATEGORIES = ['Todos', 'Algoritmos', 'Redes', 'BD', 'IA', 'Software', 'Sistemas']

export const LOCAL_COURSES = [
  {
    id: 1, title: 'Estructura de Datos y Algoritmos', category: 'Algoritmos',
    semester: 3, credits: 4, grade: 18, status: 'completado',
    tags: ['C++', 'Python', 'Complejidad'], icon: '⚙️',
    desc: 'Árboles, grafos, ordenamiento, búsqueda y análisis de complejidad O(n).'
  },
  {
    id: 2, title: 'Base de Datos I', category: 'BD',
    semester: 4, credits: 4, grade: 17, status: 'completado',
    tags: ['SQL', 'PostgreSQL', 'Normalización'], icon: '🗄️',
    desc: 'Modelo relacional, normalización hasta 3FN, consultas SQL avanzadas.'
  },
  {
    id: 3, title: 'Redes de Computadoras', category: 'Redes',
    semester: 5, credits: 3, grade: 16, status: 'completado',
    tags: ['TCP/IP', 'OSI', 'Routing'], icon: '🌐',
    desc: 'Modelo OSI, protocolos TCP/IP, configuración de routers y subnetting.'
  },
  {
    id: 4, title: 'Inteligencia Artificial', category: 'IA',
    semester: 6, credits: 4, grade: 19, status: 'completado',
    tags: ['Python', 'ML', 'Neural Nets'], icon: '🤖',
    desc: 'Búsqueda heurística, machine learning supervisado, redes neuronales básicas.'
  },
  {
    id: 5, title: 'Ingeniería de Software', category: 'Software',
    semester: 5, credits: 4, grade: 17, status: 'completado',
    tags: ['SCRUM', 'UML', 'Git'], icon: '🛠️',
    desc: 'Ciclo de vida del software, metodologías ágiles, patrones de diseño.'
  },
  {
    id: 6, title: 'Sistemas Operativos', category: 'Sistemas',
    semester: 4, credits: 4, grade: 16, status: 'completado',
    tags: ['Linux', 'C', 'Procesos'], icon: '💻',
    desc: 'Gestión de procesos, memoria, sistemas de archivos, concurrencia.'
  },
  {
    id: 7, title: 'Programación Web Full Stack', category: 'Software',
    semester: 6, credits: 3, grade: 18, status: 'completado',
    tags: ['React', 'Node.js', 'REST'], icon: '🚀',
    desc: 'Desarrollo frontend con React, backend con Node/Express, APIs RESTful.'
  },
  {
    id: 8, title: 'Seguridad Informática', category: 'Redes',
    semester: 7, credits: 3, grade: null, status: 'en_curso',
    tags: ['Criptografía', 'Pentesting', 'Firewalls'], icon: '🔐',
    desc: 'Criptografía, análisis de vulnerabilidades, hardening de sistemas.'
  },
  {
    id: 9, title: 'Deep Learning & Computer Vision', category: 'IA',
    semester: 7, credits: 4, grade: null, status: 'en_curso',
    tags: ['TensorFlow', 'CNN', 'OpenCV'], icon: '👁️',
    desc: 'Redes convolucionales, detección de objetos, procesamiento de imágenes.'
  },
  {
    id: 10, title: 'Compiladores e Intérpretes', category: 'Algoritmos',
    semester: 6, credits: 3, grade: 15, status: 'completado',
    tags: ['Flex', 'Bison', 'Gramáticas'], icon: '📝',
    desc: 'Análisis léxico, sintáctico y semántico. Generación de código intermedio.'
  },
]

export const SKILLS = [
  { name: 'Python',     level: 90, category: 'Lenguajes' },
  { name: 'JavaScript', level: 85, category: 'Lenguajes' },
  { name: 'C / C++',   level: 75, category: 'Lenguajes' },
  { name: 'Java',       level: 70, category: 'Lenguajes' },
  { name: 'React',      level: 82, category: 'Frameworks' },
  { name: 'Node.js',    level: 78, category: 'Frameworks' },
  { name: 'PostgreSQL', level: 80, category: 'Bases de Datos' },
  { name: 'MongoDB',    level: 65, category: 'Bases de Datos' },
  { name: 'Linux',      level: 85, category: 'DevOps' },
  { name: 'Docker',     level: 70, category: 'DevOps' },
  { name: 'Git',        level: 88, category: 'DevOps' },
]

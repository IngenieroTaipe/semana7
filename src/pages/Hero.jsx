import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg-grid" />
      <div className="hero-content">
        <div className="hero-badge mono fade-in-up">
          <span className="badge-dot" />
          Disponible para proyectos
        </div>

        <h1 className="hero-title fade-in-up" style={{ animationDelay: '0.1s' }}>
          <span className="title-dim mono">~$ whoami</span>
          <br />
          Estudiante de
          <br />
          <span className="title-accent">Ing. Sistemas</span>
        </h1>

        <p className="hero-desc fade-in-up" style={{ animationDelay: '0.2s' }}>
          Apasionado por algoritmos, desarrollo web y machine learning.
          Explorando la intersección entre <span className="highlight">código eficiente</span> y
          &nbsp;<span className="highlight">sistemas inteligentes</span>.
        </p>

        <div className="hero-stack fade-in-up" style={{ animationDelay: '0.3s' }}>
          {['Python','React','Node.js','PostgreSQL','Linux'].map(tech => (
            <span key={tech} className="stack-pill mono">{tech}</span>
          ))}
        </div>

        <div className="hero-cta fade-in-up" style={{ animationDelay: '0.4s' }}>
          <a href="#courses" className="btn-primary mono">./ver_cursos.sh</a>
          <a href="#projects" className="btn-outline mono">./proyectos</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="terminal-window fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="terminal-bar">
            <span className="tb-dot red"/>
            <span className="tb-dot yellow"/>
            <span className="tb-dot green"/>
            <span className="tb-title mono">portfolio.sh</span>
          </div>
          <div className="terminal-body mono">
            <div className="t-line"><span className="t-prompt">$ </span>cat perfil.txt</div>
            <div className="t-line t-out"><span className="t-key">Nombre:</span>  Dev Portfolio</div>
            <div className="t-line t-out"><span className="t-key">Carrera:</span> Ing. de Sistemas</div>
            <div className="t-line t-out"><span className="t-key">Ciclo:</span>   VII</div>
            <div className="t-line t-out"><span className="t-key">GPA:</span>     17.2 / 20</div>
            <div className="t-line"><span className="t-prompt">$ </span>ls cursos/</div>
            <div className="t-line t-out t-green">algoritmos/ bd/ ia/ redes/</div>
            <div className="t-line t-out t-green">software/   so/ web/</div>
            <div className="t-line">
              <span className="t-prompt">$ </span>
              <span className="t-cursor">▮</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

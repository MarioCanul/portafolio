import { useEffect, useMemo, useState } from 'react'
import {
  GITHUB_USER,
  experience,
  featuredProjects,
  hiddenRepos,
  profile,
  skills,
  stats,
} from './data/profile'
import { useGithubRepos } from './hooks/useGithubRepos'
import { useReveal } from './hooks/useReveal'

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#663399',
  PHP: '#4F5D95',
  Python: '#3572A5',
}

const NAV = [
  ['sobre-mi', 'Sobre mí'],
  ['tecnologias', 'Tecnologías'],
  ['experiencia', 'Experiencia'],
  ['proyectos', 'Proyectos'],
  ['contacto', 'Contacto'],
]

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000)
  if (days < 1) return 'hoy'
  if (days < 30) return `hace ${days} d`
  const m = Math.floor(days / 30)
  if (days < 365) return `hace ${m} mes${m > 1 ? 'es' : ''}`
  const y = Math.floor(days / 365)
  return `hace ${y} año${y > 1 ? 's' : ''}`
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <a href="#inicio" className="logo">
        <span className="logo-bracket">&lt;</span>
        {profile.name.split(' ')[0]}
        <span className="logo-bracket"> /&gt;</span>
      </a>
      <button className="menu-btn" aria-label="Menú" onClick={() => setOpen(!open)}>
        <span />
        <span />
      </button>
      <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        {NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-text">
        <p className="eyebrow">👋 Hola, soy</p>
        <h1>
          {profile.name}
          <span className="gradient-text">{profile.role}</span>
        </h1>
        <p className="lead">{profile.tagline}</p>
        <div className="actions">
          <a href="#proyectos" className="btn primary">
            Ver proyectos
          </a>
          <a href="#contacto" className="btn ghost">
            Contáctame
          </a>
          {profile.cvUrl && (
            <a href={profile.cvUrl} className="btn ghost" download>
              Descargar CV
            </a>
          )}
        </div>
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="hero-avatar">
        <div className="avatar-ring">
          <img src={profile.avatar} alt={profile.name} />
        </div>
        <div className="code-card">
          <code>
            <span className="k">const</span> dev = {'{'}
            <br />
            &nbsp;&nbsp;stack: <span className="s">'full-stack'</span>,
            <br />
            &nbsp;&nbsp;café: <span className="n">true</span>,
            <br />
            {'}'}
          </code>
        </div>
      </div>
    </section>
  )
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="section-title reveal">
      <span>{kicker}</span>
      <h2>{title}</h2>
    </div>
  )
}

function About() {
  return (
    <section id="sobre-mi">
      <SectionTitle kicker="01" title="Sobre mí" />
      <div className="about reveal">
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="muted">📍 {profile.location}</p>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="tecnologias">
      <SectionTitle kicker="02" title="Tecnologías que manejo" />
      <div className="skills">
        {skills.map((g) => (
          <div key={g.group} className="card skill-group reveal">
            <h3>{g.group}</h3>
            <ul>
              {g.items.map((s) => (
                <li key={s.name} className="chip">
                  {s.icon && (
                    <img
                      src={`${DEVICON}/${s.icon}.svg`}
                      className={s.light ? 'light' : undefined}
                      alt=""
                      loading="lazy"
                    />
                  )}
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experiencia">
      <SectionTitle kicker="03" title="Experiencia" />
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.role + e.company} className="reveal">
            <span className="dot" />
            <div className="card">
              <span className="period">{e.period}</span>
              <h3>
                {e.role} <span className="at">@ {e.company}</span>
              </h3>
              <p>{e.description}</p>
              <ul className="tags">
                {e.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

const reduceMotion =
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** Capturas del proyecto: avanzan solas mientras el mouse está sobre la tarjeta; en touch, con los puntos. */
function Gallery({ images, title, playing }: { images: string[]; title: string; playing: boolean }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (!playing || images.length < 2 || reduceMotion) return
    const t = setInterval(() => setI((n) => (n + 1) % images.length), 1800)
    return () => {
      clearInterval(t)
      setI(0) // al salir de la tarjeta vuelve a la primera captura
    }
  }, [playing, images.length])

  return (
    <div className="gallery">
      {images.map((src, n) => (
        <img
          key={src}
          src={src}
          alt={`${title}: captura ${n + 1}`}
          className={n === i ? 'on' : undefined}
          loading={n ? 'lazy' : undefined}
        />
      ))}
      {images.length > 1 && (
        <div className="dots">
          {images.map((src, n) => (
            <button
              key={src}
              aria-label={`Ver captura ${n + 1}`}
              aria-current={n === i}
              className={n === i ? 'on' : undefined}
              onClick={() => setI(n)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function Featured() {
  return (
    <div className="projects">
      {featuredProjects.map((p) => (
        <ProjectCard key={p.title} p={p} />
      ))}
    </div>
  )
}

function ProjectCard({ p }: { p: (typeof featuredProjects)[number] }) {
  const [hover, setHover] = useState(false)
  return (
    <article
      className="card project reveal"
      // solo mouse: en touch el pointerenter también se dispara al tocar
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      {p.images?.length ? <Gallery images={p.images} title={p.title} playing={hover} /> : null}
      <div className="project-head">
        <span className="folder">{p.collab ? '🤝' : '📁'}</span>
        <div className="links">
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" aria-label="Código">
              Código ↗
            </a>
          )}
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer" aria-label="Demo">
              Demo ↗
            </a>
          )}
        </div>
      </div>
      <h3>{p.title}</h3>
      {p.collab && <span className="badge">Colaboración</span>}
      <p>{p.description}</p>
      <ul className="tags">
        {p.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </article>
  )
}

function GithubRepos() {
  const { repos, loading, error } = useGithubRepos(GITHUB_USER)
  const [lang, setLang] = useState('Todos')
  const [showAll, setShowAll] = useState(false)

  const visible = useMemo(
    () => repos.filter((r) => !r.fork && !r.archived && !hiddenRepos.includes(r.name)),
    [repos],
  )
  const langs = useMemo(
    () => ['Todos', ...new Set(visible.map((r) => r.language).filter(Boolean) as string[])],
    [visible],
  )
  const filtered = visible.filter((r) => lang === 'Todos' || r.language === lang)
  const shown = showAll ? filtered : filtered.slice(0, 9)

  return (
    <div className="gh">
      <div className="gh-head reveal">
        <h3>
          <span className="live-dot" /> Directo desde GitHub
        </h3>
        <p className="muted">Se actualiza solo cada vez que publico un repositorio nuevo.</p>
        <div className="filters">
          {langs.map((l) => (
            <button key={l} className={l === lang ? 'active' : ''} onClick={() => setLang(l)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      {loading && <p className="muted center">Cargando repositorios…</p>}
      {error && (
        <p className="muted center">
          No se pudieron cargar los repos ({error}).{' '}
          <a href={profile.github}>Velos en GitHub ↗</a>
        </p>
      )}
      <div className="repos">
        {shown.map((r) => (
          <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="card repo">
            <h4>{r.name}</h4>
            <p>{r.description ?? 'Sin descripción'}</p>
            <div className="repo-meta">
              {r.language && (
                <span>
                  <i style={{ background: LANG_COLORS[r.language] ?? '#8b949e' }} />
                  {r.language}
                </span>
              )}
              {r.stargazers_count > 0 && <span>★ {r.stargazers_count}</span>}
              <span>{timeAgo(r.pushed_at)}</span>
            </div>
          </a>
        ))}
      </div>
      {filtered.length > 9 && (
        <div className="center">
          <button className="btn ghost" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Ver menos' : `Ver los ${filtered.length} repositorios`}
          </button>
        </div>
      )}
    </div>
  )
}

function Projects() {
  return (
    <section id="proyectos">
      <SectionTitle kicker="04" title="Proyectos" />
      <Featured />
      <GithubRepos />
    </section>
  )
}

function Contact() {
  return (
    <section id="contacto" className="contact">
      <SectionTitle kicker="05" title="¿Trabajamos juntos?" />
      <p className="lead reveal">
        Estoy abierto a nuevas oportunidades y colaboraciones. Escríbeme y con gusto platicamos.
      </p>
      <div className="actions center reveal">
        {profile.email && (
          <a className="btn primary" href={`mailto:${profile.email}`}>
            Enviar correo
          </a>
        )}
        <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        {profile.linkedin && (
          <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        )}
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <div className="bg-glow" aria-hidden />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer>
        Hecho con React + Vite por {profile.name} · {new Date().getFullYear()}
      </footer>
    </>
  )
}

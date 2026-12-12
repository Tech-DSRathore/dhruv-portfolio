import { useEffect, useRef, useState } from 'react'
import { profile, googleForm, socials, skillGroups, services, experience, projects, certificates, achievements } from './data'
import HeroArt from './HeroArt'
import Intro, { Character } from './Intro'

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['certificates', 'Achievements'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
]

// Pop-up message, bottom right. Call toast('text') from anywhere.
export function toast(text, icon = 'fa-solid fa-circle-check') {
  window.dispatchEvent(new CustomEvent('toast', { detail: { text, icon } }))
}

function Toaster() {
  const [items, setItems] = useState([])
  useEffect(() => {
    const on = (e) => {
      const id = Date.now() + Math.random()
      setItems((list) => [...list, { id, ...e.detail }])
      setTimeout(() => setItems((list) => list.filter((t) => t.id !== id)), 3500)
    }
    window.addEventListener('toast', on)
    return () => window.removeEventListener('toast', on)
  }, [])
  return (
    <div className="toasts" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className="toast">
          <i className={t.icon}></i>
          <span>{t.text}</span>
          <button aria-label="Close" onClick={() => setItems((list) => list.filter((x) => x.id !== t.id))}><i className="fa-solid fa-xmark"></i></button>
          <b className="bar"></b>
        </div>
      ))}
    </div>
  )
}

function go(e, id) {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function Cursor() {
  const dot = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const el = dot.current
    let x = -100, y = -100, cx = x, cy = y, raf
    const move = (e) => {
      x = e.clientX; y = e.clientY
      el.classList.add('show')
      el.classList.toggle('big', !!e.target.closest('a, button, input, textarea, .chip, .project, .service, .fact, .card'))
    }
    const leave = () => el.classList.remove('show')
    const tick = () => {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2
      el.style.transform = `translate(${cx}px, ${cy}px)`
      raf = requestAnimationFrame(tick)
    }
    tick()
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', move); document.removeEventListener('mouseleave', leave) }
  }, [])
  return <div className="cursor" ref={dot} aria-hidden="true"><span></span></div>
}

function Nav({ entered }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on()
    window.addEventListener('scroll', on)
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={'nav' + (scrolled ? ' solid' : '')}>
      <div className="wrap navin">
        <a href="#top" className="logo" onClick={(e) => go(e, 'top')}>
          <span id="navAvatar" className={'avatar' + (entered ? ' landed' : '')}><Character head follow /></span>
          {profile.short}
        </a>
        <nav className={open ? 'open' : ''}>
          {links.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={(e) => { go(e, id); setOpen(false) }}>{label}</a>
          ))}
          <a href="#contact" className="btn small" onClick={(e) => { go(e, 'contact'); setOpen(false) }}>Hire me</a>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
        </button>
      </div>
    </header>
  )
}

function Typer({ words }) {
  const [i, setI] = useState(0)
  const [txt, setTxt] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i % words.length]
    let t
    if (!del && txt === w) t = setTimeout(() => setDel(true), 1600)
    else if (del && txt === '') { setDel(false); setI(i + 1) }
    else t = setTimeout(() => setTxt(del ? w.slice(0, txt.length - 1) : w.slice(0, txt.length + 1)), del ? 40 : 80)
    return () => clearTimeout(t)
  }, [txt, del, i, words])
  return <span className="typer">{txt}<b>|</b></span>
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap heroin">
        <div className="herotext">
          <p className="hi">Hi there, I’m</p>
          <h1>{profile.name}</h1>
          <p className="role">I’m a <Typer words={profile.roles} /></p>
          <p className="lead">{profile.intro}</p>
          <p className="where">
            <i className="fa-solid fa-location-dot"></i> {profile.location}
            <span className="dot"></span>
            <i className="fa-solid fa-graduation-cap"></i> {profile.title}
          </p>
          <div className="ctas">
            <a href="#projects" className="btn" onClick={(e) => go(e, 'projects')}>View my work</a>
            {profile.resume
              ? <a href={profile.resume} className="btn ghost" download="Dhruvrajsingh_Rathore_Resume.pdf" onClick={() => toast('CV downloaded', 'fa-solid fa-file-arrow-down')}><i className="fa-solid fa-download"></i> Download CV</a>
              : <a href="#contact" className="btn ghost" onClick={(e) => go(e, 'contact')}>Let’s talk</a>}
          </div>
          <div className="socials">
            {socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}><i className={s.icon}></i></a>
            ))}
          </div>
        </div>
        <div className="heroart">
          <HeroArt />
          {[
            ['js', 'fa-brands fa-js', 'JavaScript'],
            ['html', 'fa-brands fa-html5', 'HTML'],
            ['css', 'fa-brands fa-css3-alt', 'CSS'],
            ['figma', 'fa-brands fa-figma', 'Figma'],
            ['gh', 'fa-brands fa-github', 'GitHub'],
          ].map(([k, icon, label]) => (
            <span key={k} className={'tech ' + k} title={label} aria-label={label}><i className={icon}></i></span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Head({ k, title, sub }) {
  return (
    <div className="head reveal">
      <p className="kicker">{k}</p>
      <h2>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  )
}

function About() {
  const facts = [
    [profile.cgpa, 'CGPA in Computer Engineering'],
    [experience.filter((x) => !x.work).length, 'Leadership roles in CSI & GDG'],
    [skillGroups.reduce((n, g) => n + g.items.length, 0) + services.length, 'Skills across code & design'],
    [projects.length, 'Projects in this portfolio'],
  ]
  return (
    <section id="about" className="band">
      <div className="wrap about">
        <div className="reveal">
          <p className="kicker">About me</p>
          <h2>A developer who designs, and a designer who ships.</h2>
          <p>
            I’m a third-year Computer Engineering student at {profile.college}, {profile.location}. I enjoy the whole
            journey of a product — sketching the idea, designing the screens in Figma, and building them in React
            with a working backend.
          </p>
          <p>
            Outside the classroom I’m the Chairperson of CSI and an Organizer at GDG in my college, where I earlier
            led creative and graphics work. That mix of tech and design is what I bring to every project.
          </p>
          <p>
            I also use AI tools — Claude, ChatGPT, Gemini, NotebookLM, Google Flow, Napkin AI and more — to research,
            design and build faster, in my projects and my extracurricular work.
          </p>
        </div>
        <div className="facts reveal">
          {facts.map(([n, l]) => (
            <div key={l} className="fact"><strong>{n}</strong><span>{l}</span></div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Head k="Skills" title="What I work with" sub="The languages, frameworks and tools I use every week." />
        <div className="skillgrid">
          {skillGroups.map((g) => (
            <div key={g.title} className="card reveal">
              <h3>{g.title}</h3>
              <div className="chips">
                {g.items.map((s) => (
                  <div key={s.name} className="chip">
                    <i className={s.icon} style={{ color: s.color }}></i>
                    {s.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <h3 className="what reveal">What I can build for you</h3>
        <div className="services">
          {services.map((s) => (
            <div key={s.name} className="service reveal">
              <i className={s.icon}></i>
              <h4>{s.name}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="band">
      <div className="wrap">
        <Head k="Experience" title="Work & leadership" sub="My internship, and the student communities I lead and have led at SFIT." />
        <div className="timeline">
          {experience.map((x) => (
            <div key={x.role + x.org} className={'tl reveal' + (x.current ? ' now' : '')}>
              <span className="pin"></span>
              <div className="card">
                <span className="when">{x.when}</span>
                <h3>{x.role}</h3>
                <p className="org">{x.org}</p>
                <p>{x.text}</p>
                {x.points && <ul className="pts">{x.points.map((t) => <li key={t}>{t}</li>)}</ul>}
              </div>
            </div>
          ))}
        </div>
        <div className="edu card reveal">
          <i className="fa-solid fa-building-columns"></i>
          <div>
            <h3>{profile.college}</h3>
            <p>B.E. Computer Engineering · Third Year (TE) · CGPA {profile.cgpa} · Sept 2024 – Present</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Certificates() {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    if (!open) return
    const key = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open])
  return (
    <section id="certificates">
      <div className="wrap">
        <Head k="Achievements" title="Achievements & certifications" sub="Hackathons, and job simulations I’ve completed with global companies." />
        {achievements.map((a) => (
          <div key={a.title} className="achv reveal">
            <i className="fa-solid fa-trophy"></i>
            <div>
              <span className="when">{a.year}</span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          </div>
        ))}
        <div className="certs">
          {certificates.map((c) => (
            <article key={c.title} className="cert reveal" style={{ '--t': c.tint }}>
              <button className="certimg" onClick={() => setOpen(c)} aria-label={`View ${c.title} certificate`}>
                <img src={c.image} alt={`${c.issuer} ${c.title} certificate`} loading="lazy" />
                <span><i className="fa-solid fa-magnifying-glass-plus"></i> View</span>
              </button>
              <div className="certbody">
                <p className="issuer"><b>{c.issuer}</b> · via {c.via} · {c.date}</p>
                <h3>{c.title}</h3>
                <div className="tags">{c.skills.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <img src={open.image} alt={`${open.issuer} ${open.title} certificate`} onClick={(e) => e.stopPropagation()} />
          <button className="close" onClick={() => setOpen(null)} aria-label="Close"><i className="fa-solid fa-xmark"></i></button>
        </div>
      )}
    </section>
  )
}

const filters = [
  ['all', 'All'],
  ['web', 'Web development'],
  ['uiux', 'UI/UX · Figma'],
  ['graphics', 'Graphics · Canva'],
]

function Projects() {
  const [f, setF] = useState('all')
  const list = projects.filter((p) => f === 'all' || p.category === f)
  return (
    <section id="projects">
      <div className="wrap">
        <Head k="Projects" title="Things I’ve built and designed" />
        <div className="filters" role="tablist">
          {filters.map(([id, label]) => (
            <button key={id} role="tab" aria-selected={f === id} className={f === id ? 'on' : ''} onClick={() => setF(id)}>{label}</button>
          ))}
        </div>
        <div className="pgrid">
          {list.map((p) => (
            <article key={p.title} className="project">
              <div className="thumb" style={{ '--t': p.tint }}>
                <i className={p.icon}></i>
                <span className="cat">{filters.find((x) => x[0] === p.category)[1]}</span>
              </div>
              <div className="pbody">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="plinks">
                  {p.demo && <a className="pbtn" href={p.demo} target="_blank" rel="noreferrer"><i className="fa-solid fa-arrow-up-right-from-square"></i> Live demo</a>}
                  {p.link
                    ? <a className="plink" href={p.link} target="_blank" rel="noreferrer">{p.demo ? <><i className="fa-brands fa-github"></i> Code</> : <>View project <i className="fa-solid fa-arrow-right"></i></>}</a>
                    : !p.demo && <span className="plink off">Link coming soon</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', msg: '' })
  const [status, setStatus] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const ready = googleForm.name && googleForm.email && googleForm.message
  const send = async (e) => {
    e.preventDefault()
    if (!ready) {
      const body = `${form.msg}\n\n— ${form.name} (${form.email})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + form.name)}&body=${encodeURIComponent(body)}`
      setStatus(`Your mail app should open with this message. If it doesn’t, write to ${profile.email}.`)
      return
    }
    setStatus('sending')
    const data = new FormData()
    data.append(googleForm.name, form.name)
    data.append(googleForm.email, form.email)
    data.append(googleForm.message, form.msg)
    try {
      await fetch(googleForm.action, { method: 'POST', mode: 'no-cors', body: data })
      setForm({ name: '', email: '', msg: '' })
      setStatus('Thanks! Your message has been sent — I’ll get back to you soon.')
      toast('Message sent', 'fa-solid fa-paper-plane')
    } catch {
      setStatus(`Sorry, that didn’t go through. Please email me at ${profile.email}.`)
      toast('Message not sent — please try again', 'fa-solid fa-triangle-exclamation')
    }
  }
  return (
    <section id="contact" className="band contact">
      <div className="wrap cgrid">
        <div className="reveal">
          <p className="kicker">Contact</p>
          <h2>Have a project, internship or event in mind?</h2>
          <p>I’m open to internships, freelance web and design work, and collaborations with student communities.</p>
          <ul className="clist">
            <li><i className="fa-solid fa-envelope"></i><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><i className="fa-solid fa-location-dot"></i>{profile.location}</li>
            <li><i className="fa-solid fa-building-columns"></i>{profile.college}</li>
          </ul>
          <div className="socials">
            {socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}><i className={s.icon}></i></a>
            ))}
          </div>
          {profile.showSampleNote && <p className="note">LinkedIn and Instagram links are placeholders until the real ones are added.</p>}
        </div>
        <form className="card form reveal" onSubmit={send}>
          <label>Your name<input id="cname" required value={form.name} onChange={set('name')} /></label>
          <label>Your email<input id="cemail" type="email" required value={form.email} onChange={set('email')} /></label>
          <label>Message<textarea id="cmsg" rows="5" required value={form.msg} onChange={set('msg')} /></label>
          <button className="btn" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : <>Send message <i className="fa-solid fa-paper-plane"></i></>}
          </button>
          {status && status !== 'sending' && <p className="status" role="status">{status}</p>}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <a href="#top" className="logo" onClick={(e) => go(e, 'top')}><span>DR</span>{profile.name}</a>
        <p>Designed & built by {profile.short} with React · © {new Date().getFullYear()}</p>
        <div className="socials">
          {socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}><i className={s.icon}></i></a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [entered, setEntered] = useState(false)
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <>
      {!entered && <Intro onEnter={() => { setEntered(true); window.scrollTo(0, 0) }} />}
      <Cursor />
      <Toaster />
      <Nav entered={entered} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Certificates />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
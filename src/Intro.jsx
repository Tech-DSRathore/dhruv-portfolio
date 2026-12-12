import { useEffect, useRef, useState } from 'react'
import { profile } from './data'

// Full-screen intro: an original cartoon character. Click it to open the portfolio.
// head = true crops to the face (used as the nav avatar); follow = eyes track the mouse
export function Character({ head = false, follow = false }) {
  const ref = useRef(null)
  const [look, setLook] = useState([0, 0])
  useEffect(() => {
    if (!follow) return
    const on = (e) => {
      const r = ref.current?.getBoundingClientRect()
      if (!r) return
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2)
      const d = Math.hypot(dx, dy) || 1
      setLook([(dx / d) * 4, (dy / d) * 3])
    }
    window.addEventListener('mousemove', on)
    return () => window.removeEventListener('mousemove', on)
  }, [follow])
  return (
    <svg ref={ref} viewBox={head ? '80 46 140 140' : '0 0 300 380'} aria-hidden="true">
      <ellipse cx="150" cy="364" rx="92" ry="12" fill="#000" opacity=".35" />
      {/* legs */}
      <rect x="112" y="290" width="30" height="64" rx="12" fill="#2a2f45" />
      <rect x="158" y="290" width="30" height="64" rx="12" fill="#2a2f45" />
      <rect x="104" y="342" width="44" height="18" rx="9" fill="#f2f0eb" />
      <rect x="152" y="342" width="44" height="18" rx="9" fill="#f2f0eb" />
      {/* hoodie body */}
      <path d="M86 300 Q84 200 150 192 Q216 200 214 300 Z" fill="#ff6b57" />
      <path d="M128 196 L150 232 L172 196" fill="none" stroke="#e5563f" strokeWidth="6" strokeLinecap="round" />
      <rect x="128" y="262" width="44" height="22" rx="8" fill="#e5563f" />
      {/* left arm holding laptop */}
      <path d="M94 222 Q64 260 74 296" fill="none" stroke="#ff6b57" strokeWidth="24" strokeLinecap="round" />
      {/* laptop */}
      <g transform="rotate(-8 120 270)">
        <rect x="70" y="248" width="92" height="58" rx="6" fill="#c9ced8" />
        <rect x="76" y="254" width="80" height="46" rx="3" fill="#1c1d22" />
        <text x="116" y="283" fontSize="18" fontWeight="700" fill="#ff6b57" textAnchor="middle" fontFamily="Space Grotesk, sans-serif">&lt;/&gt;</text>
      </g>
      <circle cx="72" cy="300" r="11" fill="#e8b48a" />
      {/* waving right arm */}
      <g className="wave">
        <path d="M206 222 Q240 196 236 152" fill="none" stroke="#ff6b57" strokeWidth="24" strokeLinecap="round" />
        <circle cx="236" cy="140" r="14" fill="#e8b48a" />
      </g>
      {/* headphones around neck */}
      <path d="M116 196 Q150 220 184 196" fill="none" stroke="#4d6bff" strokeWidth="7" strokeLinecap="round" />
      <rect x="104" y="186" width="16" height="22" rx="6" fill="#4d6bff" />
      <rect x="180" y="186" width="16" height="22" rx="6" fill="#4d6bff" />
      {/* neck + head */}
      <rect x="138" y="170" width="24" height="24" rx="8" fill="#d9a077" />
      <circle cx="150" cy="122" r="58" fill="#e8b48a" />
      <circle cx="94" cy="126" r="11" fill="#e8b48a" />
      <circle cx="206" cy="126" r="11" fill="#e8b48a" />
      {/* hair */}
      <path d="M92 116 Q88 56 150 58 Q212 56 208 116 Q196 86 170 84 Q176 72 158 76 Q140 70 128 84 Q104 88 92 116 Z" fill="#1d1d22" />
      {/* glasses */}
      <g fill="none" stroke="#1d1d22" strokeWidth="4">
        <rect x="108" y="110" width="36" height="28" rx="10" />
        <rect x="156" y="110" width="36" height="28" rx="10" />
        <path d="M144 122 L156 122" />
      </g>
      {/* eyes */}
      <g transform={`translate(${look[0]} ${look[1]})`}>
        <g className="eyes">
          <circle cx="126" cy="124" r="5" fill="#1d1d22" />
          <circle cx="174" cy="124" r="5" fill="#1d1d22" />
        </g>
      </g>
      {/* cheeks + smile */}
      <circle cx="112" cy="150" r="7" fill="#ff8f7f" opacity=".6" />
      <circle cx="188" cy="150" r="7" fill="#ff8f7f" opacity=".6" />
      <path d="M132 152 Q150 170 168 152" fill="none" stroke="#1d1d22" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export default function Intro({ onEnter }) {
  const [leaving, setLeaving] = useState(false)
  const btn = useRef(null)
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])
  const open = () => {
    if (leaving) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const b = btn.current, svg = b.querySelector('svg'), target = document.getElementById('navAvatar')
    if (!reduce && target) {
      const br = b.getBoundingClientRect(), sr = svg.getBoundingClientRect(), tr = target.getBoundingClientRect()
      // centre of the face inside the svg (viewBox 300 x 380, face centre at 150,122, face ~132 units tall)
      const hx = sr.left + sr.width * (150 / 300), hy = sr.top + sr.height * (122 / 380)
      const scale = tr.height / (sr.height * (132 / 380))
      b.style.animation = 'none'
      b.style.transformOrigin = `${hx - br.left}px ${hy - br.top}px`
      b.getBoundingClientRect()
      b.style.transition = 'transform .95s cubic-bezier(.65,0,.25,1), opacity .25s ease .8s'
      b.style.transform = `translate(${tr.left + tr.width / 2 - hx}px, ${tr.top + tr.height / 2 - hy}px) scale(${scale})`
      b.style.opacity = '0'
    }
    setLeaving(true)
    setTimeout(onEnter, reduce || !target ? 0 : 1000)
  }
  return (
    <div className={'intro' + (leaving ? ' leaving' : '')}>
      <div className="introin">
        <div className="bubble">
          Hi! I’m <strong>{profile.name}</strong>
          <span>Click me to open my portfolio</span>
        </div>
        <button ref={btn} className="char" onClick={open} aria-label={`Open ${profile.name}'s portfolio`}>
          <Character />
        </button>
        <p className="tap">
          <i className="fa-solid fa-hand-pointer"></i> Tap the character
        </p>
      </div>
    </div>
  )
}

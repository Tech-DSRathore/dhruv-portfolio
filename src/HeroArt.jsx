// Hero illustration: a Figma artboard and a code editor side by side —
// designer + developer in one picture. Pure SVG, no images needed.
export default function HeroArt() {
  const mono = 'JetBrains Mono, ui-monospace, Menlo, monospace'
  return (
    <svg viewBox="-10 -20 590 520" role="img" aria-label="Illustration of a Figma design board and a React code editor">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#4d6bff" stopOpacity=".45" />
          <stop offset="1" stopColor="#4d6bff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glow2" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff6b57" stopOpacity=".35" />
          <stop offset="1" stopColor="#ff6b57" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="320" cy="230" r="240" fill="url(#glow)" />
      <circle cx="420" cy="120" r="150" fill="url(#glow2)" />
      {/* rotating dashed rings */}
      <g className="spin">
        <circle cx="330" cy="235" r="215" fill="none" stroke="#4d6bff" strokeOpacity=".45" strokeWidth="2" strokeDasharray="6 14" />
      </g>
      {/* sparkles */}
      {[[530, 20, 1], [560, 300, .7]].map(([x, y, k], i) => (
        <path key={i} className={'twinkle t' + i} transform={`translate(${x} ${y}) scale(${k})`}
          d="M0 -16 C2 -4 4 -2 16 0 C4 2 2 4 0 16 C-2 4 -4 2 -16 0 C-4 -2 -2 -4 0 -16 Z" fill={i % 2 ? '#ff6b57' : '#f4b400'} />
      ))}

      {/* pen-tool curve */}
      <g className="float2">
        <path d="M24 170 C 70 40, 150 40, 170 120" fill="none" stroke="#ff6b57" strokeWidth="3" />
        <line x1="24" y1="170" x2="70" y2="40" stroke="#a3a3ad" strokeWidth="1.5" />
        <line x1="170" y1="120" x2="150" y2="40" stroke="#a3a3ad" strokeWidth="1.5" />
        <rect x="18" y="164" width="12" height="12" fill="#111214" stroke="#ff6b57" strokeWidth="2" />
        <rect x="164" y="114" width="12" height="12" fill="#111214" stroke="#ff6b57" strokeWidth="2" />
        <circle cx="70" cy="40" r="5" fill="#a3a3ad" />
        <circle cx="150" cy="40" r="5" fill="#a3a3ad" />
      </g>

      {/* design artboard */}
      <g className="float1">
        <rect x="170" y="30" width="370" height="290" rx="16" fill="#f2f0eb" />
        <circle cx="192" cy="50" r="5" fill="#ff6b57" />
        <circle cx="208" cy="50" r="5" fill="#f4b400" />
        <circle cx="224" cy="50" r="5" fill="#22b8a6" />
        <text x="250" y="54" fontSize="12" fill="#55555e" fontFamily="Inter, sans-serif">Figma — Event app / Home</text>
        <line x1="170" y1="68" x2="540" y2="68" stroke="#dcd9d2" />
        {/* layers panel */}
        <rect x="182" y="82" width="74" height="226" rx="8" fill="#e6e3dc" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x="192" y={96 + i * 22} width={i % 2 ? 44 : 56} height="8" rx="4" fill={i === 2 ? '#4d6bff' : '#c4c0b8'} />
        ))}
        {/* phone mock */}
        <rect x="300" y="84" width="128" height="224" rx="20" fill="#111214" />
        <rect x="312" y="100" width="104" height="56" rx="10" fill="#ff6b57" />
        <text x="322" y="124" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Inter, sans-serif">CSI × GDG</text>
        <text x="322" y="140" fontSize="9" fill="#fff" fontFamily="Inter, sans-serif">Tech Fest</text>
        <rect x="312" y="166" width="48" height="48" rx="10" fill="#4d6bff" />
        <rect x="368" y="166" width="48" height="48" rx="10" fill="#2a2b31" />
        <rect x="312" y="224" width="104" height="8" rx="4" fill="#3a3b42" />
        <rect x="312" y="240" width="72" height="8" rx="4" fill="#3a3b42" />
        <rect x="312" y="270" width="104" height="24" rx="12" fill="#f2f0eb" />
        {/* selection */}
        <rect x="306" y="94" width="116" height="68" fill="none" stroke="#4d6bff" strokeWidth="1.5" strokeDasharray="5 4" />
        {[[306, 94], [422, 94], [306, 162], [422, 162]].map(([x, y]) => (
          <rect key={x + '-' + y} x={x - 4} y={y - 4} width="8" height="8" fill="#fff" stroke="#4d6bff" strokeWidth="1.5" />
        ))}
        {/* palette */}
        {['#ff6b57', '#4d6bff', '#111214', '#22b8a6', '#f4b400'].map((c, i) => (
          <circle key={c} cx="482" cy={104 + i * 34} r="12" fill={c} stroke="#fff" strokeWidth="3" />
        ))}
      </g>

      {/* code editor */}
      <g className="float3">
        <rect x="20" y="230" width="320" height="220" rx="14" fill="#1a1b1f" stroke="#2f3037" />
        <text x="38" y="256" fontSize="12" fill="#a3a3ad" fontFamily={mono}>Portfolio.jsx</text>
        <line x1="20" y1="268" x2="340" y2="268" stroke="#2f3037" />
        <text fontSize="13" fontFamily={mono}>
          <tspan x="38" y="294" fill="#4d8bff">const</tspan><tspan fill="#f2f0eb"> dev = {'{'}</tspan>
          <tspan x="54" y="318" fill="#f2f0eb">name: </tspan><tspan fill="#ffb199">'Dhruvrajsingh'</tspan><tspan fill="#f2f0eb">,</tspan>
          <tspan x="54" y="342" fill="#f2f0eb">code: [</tspan><tspan fill="#ffb199">'React'</tspan><tspan fill="#f2f0eb">, </tspan><tspan fill="#ffb199">'JS'</tspan><tspan fill="#f2f0eb">],</tspan>
          <tspan x="54" y="366" fill="#f2f0eb">design: [</tspan><tspan fill="#ffb199">'Figma'</tspan><tspan fill="#f2f0eb">],</tspan>
          <tspan x="54" y="390" fill="#f2f0eb">leads: [</tspan><tspan fill="#ffb199">'CSI'</tspan><tspan fill="#f2f0eb">, </tspan><tspan fill="#ffb199">'GDG'</tspan><tspan fill="#f2f0eb">],</tspan>
          <tspan x="38" y="414" fill="#f2f0eb">{'}'}</tspan>
        </text>
        <rect x="52" y="424" width="2" height="14" fill="#ff6b57" className="blink" />
      </g>

      {/* React badge */}
      <g className="float3">
        <circle cx="520" cy="420" r="44" fill="#1a1b1f" stroke="#61dafb" strokeOpacity=".6" strokeWidth="2" />
        <g className="spin" style={{ transformOrigin: '520px 420px' }} fill="none" stroke="#61dafb" strokeWidth="3">
          <ellipse cx="520" cy="420" rx="30" ry="11" />
          <ellipse cx="520" cy="420" rx="30" ry="11" transform="rotate(60 520 420)" />
          <ellipse cx="520" cy="420" rx="30" ry="11" transform="rotate(120 520 420)" />
        </g>
        <circle cx="520" cy="420" r="5" fill="#61dafb" />
      </g>
      {/* collaborator cursor */}
      <g className="float2">
        <path d="M430 330 l0 30 l8 -8 l6 14 l6 -3 l-6 -13 l11 0 z" fill="#ff6b57" stroke="#fff" strokeWidth="1.5" />
        <rect x="440" y="358" width="112" height="24" rx="12" fill="#ff6b57" />
        <text x="496" y="374" fontSize="12" fontWeight="600" fill="#fff" textAnchor="middle" fontFamily="Inter, sans-serif">Dhruvrajsingh</text>
      </g>
    </svg>
  )
}

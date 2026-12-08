// Layered SVG illustrations for project cards. Each <g data-z> layer gets
// pushed forward in 3D by CSS so the card has real depth when tilted.
const R = '#ff2a2a'
const W = '#ece8ec'
const G = '#3a3640'

export default function ProjectIcon({ type }) {
  switch (type) {
    case 'qa':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="112" rx="74" ry="6" fill={R} opacity=".35" />
          <rect x="22" y="14" width="156" height="92" rx="10" fill="#1b181d" stroke={W} strokeWidth="2.5" />
          <rect x="22" y="14" width="22" height="92" rx="6" fill={G} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x="28" y={26 + i * 14} width="10" height="5" rx="2" fill={i === 0 ? R : W} opacity=".8" />)}
          <circle cx="76" cy="50" r="18" fill="none" stroke={G} strokeWidth="8" />
          <circle cx="76" cy="50" r="18" fill="none" stroke={R} strokeWidth="8" strokeDasharray="90 113" transform="rotate(-90 76 50)" />
          <path d="M69 50 l5 5 l9 -10" fill="none" stroke={W} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {[16, 24, 12, 28, 20, 30, 26].map((h, i) => <rect key={i} x={106 + i * 9} y={68 - h} width="6" height={h} rx="2" fill={i % 3 === 1 ? W : R} opacity={i % 3 === 1 ? 0.8 : 1} />)}
          <rect x="54" y="80" width="114" height="6" rx="3" fill={W} opacity=".5" />
          <rect x="54" y="92" width="80" height="6" rx="3" fill={R} opacity=".8" />
        </svg>
      )
    case 'erp':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="112" rx="72" ry="6" fill={R} opacity=".35" />
          <path d="M34 100 V58 L60 44 V58 L86 44 V58 L112 44 V100 Z" fill="#1b181d" stroke={W} strokeWidth="3" strokeLinejoin="round" />
          <rect x="118" y="26" width="16" height="74" rx="3" fill={R} />
          <rect x="46" y="72" width="12" height="12" rx="2" fill={R} />
          <rect x="66" y="72" width="12" height="12" rx="2" fill={W} opacity=".8" />
          <rect x="86" y="72" width="12" height="12" rx="2" fill={R} />
          <g fill={W}>
            {[0, 3, 5, 8, 10, 12, 15, 17].map((x) => <rect key={x} x={144 + x * 1.9} y="56" width={x % 3 ? 1.6 : 2.6} height="30" />)}
          </g>
          <rect x="140" y="50" width="40" height="42" rx="4" fill="none" stroke={R} strokeWidth="2.5" />
        </svg>
      )
    case 'hrms':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="112" rx="66" ry="6" fill={R} opacity=".35" />
          <rect x="44" y="18" width="78" height="88" rx="10" fill="#1b181d" stroke={W} strokeWidth="3" />
          <rect x="70" y="12" width="26" height="10" rx="4" fill={R} />
          <circle cx="83" cy="48" r="12" fill={W} />
          <path d="M63 80 q20 -24 40 0" fill={R} />
          <rect x="60" y="88" width="46" height="6" rx="3" fill={W} opacity=".6" />
          <rect x="132" y="30" width="40" height="40" rx="6" fill="none" stroke={R} strokeWidth="3" />
          <path d="M140 50 l8 8 l16 -16" fill="none" stroke={W} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="132" y="78" width="40" height="8" rx="4" fill={R} opacity=".8" />
        </svg>
      )
    case 'users':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <rect x="30" y="18" width="140" height="88" rx="10" fill="#1b181d" stroke={G} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx="54" cy={40 + i * 24} r="7" fill={i === 0 ? R : W} />
              <rect x="70" y={36 + i * 24} width={70 - i * 14} height="8" rx="4" fill={W} opacity=".7" />
              <rect x="146" y={36 + i * 24} width="14" height="8" rx="3" fill={R} opacity={0.9 - i * 0.25} />
            </g>
          ))}
          <ellipse cx="100" cy="112" rx="70" ry="6" fill={R} opacity=".35" />
        </svg>
      )
    case 'cart':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="110" rx="60" ry="7" fill={R} opacity=".35" />
          <path d="M40 26 H58 L72 80 H142 L156 40 H64" fill="none" stroke={W} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
          <rect x="80" y="44" width="22" height="22" rx="4" fill={R} />
          <rect x="108" y="48" width="18" height="18" rx="4" fill={W} opacity=".85" />
          <circle cx="80" cy="96" r="8" fill={R} />
          <circle cx="134" cy="96" r="8" fill={R} />
          <circle cx="158" cy="22" r="12" fill={R} />
          <text x="153" y="27" fill="#fff" fontSize="13" fontWeight="900">3</text>
        </svg>
      )
    case 'books':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="110" rx="70" ry="7" fill={R} opacity=".35" />
          <rect x="44" y="30" width="20" height="74" rx="3" fill={R} />
          <rect x="66" y="22" width="18" height="82" rx="3" fill={W} opacity=".9" />
          <rect x="86" y="36" width="22" height="68" rx="3" fill="#8a1218" />
          <rect x="112" y="28" width="18" height="76" rx="3" fill={W} opacity=".6" transform="rotate(12 121 66)" />
          <rect x="140" y="58" width="34" height="46" rx="4" fill="#1b181d" stroke={G} />
          <path d="M148 80 l6 6 l12 -14" stroke={R} strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      )
    case 'results':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <rect x="36" y="16" width="128" height="92" rx="10" fill="#1b181d" stroke={G} />
          <rect x="48" y="28" width="50" height="8" rx="4" fill={W} opacity=".7" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={54 + i * 24} y={92 - (20 + i * 12)} width="14" height={20 + i * 12} rx="2" fill={i === 3 ? R : W} opacity={i === 3 ? 1 : 0.55} />
          ))}
          <circle cx="146" cy="34" r="12" fill={R} />
          <text x="140" y="39" fill="#fff" fontSize="13" fontWeight="900">A</text>
        </svg>
      )
    case 'api':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="110" rx="70" ry="7" fill={R} opacity=".35" />
          <rect x="28" y="22" width="70" height="40" rx="8" fill="#1b181d" stroke={G} />
          <text x="38" y="47" fill={R} fontSize="13" fontWeight="900">GET</text>
          <text x="70" y="47" fill={W} fontSize="11" fontWeight="700">/api</text>
          <path d="M100 42 H124" stroke={W} strokeWidth="3" strokeDasharray="5 4" />
          <rect x="124" y="22" width="52" height="40" rx="8" fill={R} />
          <text x="134" y="47" fill="#fff" fontSize="13" fontWeight="900">200</text>
          <rect x="52" y="72" width="100" height="26" rx="13" fill={W} opacity=".9" />
          <path d="M66 85 l6 6 l12 -12" stroke="#16a34a" strokeWidth="4" fill="none" strokeLinecap="round" />
          <rect x="92" y="81" width="48" height="7" rx="3.5" fill="#888" />
        </svg>
      )
    case 'bank':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="112" rx="70" ry="6" fill={R} opacity=".35" />
          <path d="M50 44 L100 16 L150 44 Z" fill={R} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={60 + i * 22} y="50" width="10" height="40" rx="2" fill={W} opacity=".85" />)}
          <rect x="46" y="92" width="108" height="10" rx="3" fill={W} />
          <circle cx="158" cy="30" r="14" fill="#1b181d" stroke={R} strokeWidth="3" />
          <text x="152" y="36" fill={R} fontSize="15" fontWeight="900">₹</text>
        </svg>
      )
    case 'calendar':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="112" rx="70" ry="6" fill={R} opacity=".35" />
          <rect x="44" y="20" width="96" height="86" rx="10" fill="#1b181d" stroke={G} />
          <rect x="44" y="20" width="96" height="22" rx="10" fill={R} />
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
            <rect key={`${r}${c}`} x={54 + c * 20} y={52 + r * 17} width="12" height="10" rx="2" fill={r === 1 && c === 2 ? R : W} opacity={r === 1 && c === 2 ? 1 : 0.45} />
          )))}
          <circle cx="150" cy="80" r="18" fill={W} />
          <path d="M150 80 V68 M150 80 L160 86" stroke={R} strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    case 'chat':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="112" rx="70" ry="6" fill={R} opacity=".35" />
          <path d="M34 22 H120 a10 10 0 0 1 10 10 V62 a10 10 0 0 1 -10 10 H64 L46 86 V72 H34 a10 10 0 0 1 -10 -10 V32 a10 10 0 0 1 10 -10 Z" fill={W} opacity=".9" />
          {[0, 1, 2].map((i) => <circle key={i} cx={58 + i * 20} cy="47" r="5" fill={R} />)}
          <path d="M92 52 H166 a10 10 0 0 1 10 10 V88 a10 10 0 0 1 -10 10 H160 V110 L144 98 H92 a10 10 0 0 1 -10 -10 V62 a10 10 0 0 1 10 -10 Z" fill={R} />
          <rect x="96" y="68" width="60" height="6" rx="3" fill="#fff" opacity=".85" />
          <rect x="96" y="80" width="40" height="6" rx="3" fill="#fff" opacity=".6" />
        </svg>
      )
    case 'bug':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="112" rx="70" ry="6" fill={R} opacity=".35" />
          <ellipse cx="80" cy="66" rx="24" ry="30" fill={R} />
          <circle cx="80" cy="34" r="12" fill="#8a1218" />
          <path d="M80 40 V96" stroke="#1b181d" strokeWidth="3" />
          {[-1, 1].map((s) => [50, 66, 82].map((y) => (
            <path key={`${s}${y}`} d={`M${80 + s * 22} ${y} L${80 + s * 38} ${y - 8}`} stroke={W} strokeWidth="3.5" strokeLinecap="round" />
          )))}
          <rect x="124" y="30" width="54" height="62" rx="8" fill="#1b181d" stroke={G} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <path d={`M132 ${46 + i * 16} l4 4 l8 -8`} stroke={i < 2 ? '#22c55e' : R} strokeWidth="3" fill="none" strokeLinecap="round" />
              <rect x="150" y={42 + i * 16} width="20" height="6" rx="3" fill={W} opacity=".6" />
            </g>
          ))}
        </svg>
      )
    case 'weather':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="112" rx="70" ry="6" fill={R} opacity=".35" />
          <circle cx="82" cy="44" r="20" fill={R} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <rect key={a} x="80" y="10" width="4" height="10" rx="2" fill={R} transform={`rotate(${a} 82 44)`} />
          ))}
          <path d="M70 92 a18 18 0 0 1 4 -35 a24 24 0 0 1 46 -4 a16 16 0 0 1 10 39 Z" fill={W} />
          <text x="138" y="50" fill={W} fontSize="20" fontWeight="900">28°</text>
        </svg>
      )
    case 'quiz':
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="112" rx="70" ry="6" fill={R} opacity=".35" />
          <rect x="40" y="16" width="120" height="90" rx="10" fill="#1b181d" stroke={G} />
          <text x="52" y="40" fill={R} fontSize="18" fontWeight="900">Q?</text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx="58" cy={56 + i * 16} r="5" fill={i === 1 ? R : 'none'} stroke={i === 1 ? R : W} strokeWidth="2" />
              <rect x="70" y={52 + i * 16} width={60 - i * 10} height="8" rx="4" fill={W} opacity={i === 1 ? 0.9 : 0.5} />
            </g>
          ))}
          <circle cx="146" cy="30" r="12" fill="none" stroke={R} strokeWidth="3" />
          <path d="M146 30 V22" stroke={R} strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    case 'browser':
    default:
      return (
        <svg viewBox="0 0 200 120" className="p-icon">
          <ellipse cx="100" cy="112" rx="70" ry="6" fill={R} opacity=".35" />
          <rect x="26" y="14" width="148" height="94" rx="10" fill="#1b181d" stroke={G} />
          <rect x="26" y="14" width="148" height="18" rx="10" fill="#2a262d" />
          {[0, 1, 2].map((i) => <circle key={i} cx={38 + i * 10} cy="23" r="3" fill={i === 0 ? R : '#666'} />)}
          <text x="44" y="70" fill={R} fontSize="26" fontWeight="900">&lt;/&gt;</text>
          <rect x="108" y="48" width="52" height="8" rx="4" fill={W} opacity=".75" />
          <rect x="108" y="62" width="40" height="8" rx="4" fill={W} opacity=".45" />
          <rect x="108" y="76" width="30" height="8" rx="4" fill={R} />
        </svg>
      )
  }
}

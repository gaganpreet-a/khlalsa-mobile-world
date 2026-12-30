// A phone taken apart. Each layer links to the service that looks after it.
const ISO = 'matrix(0.866 0.5 -0.866 0.5 0 0)'

function Plate({ fill, edge, opacity = 1, children }) {
  return (
    <>
      <g transform="translate(0 11)"><rect transform={ISO} width="170" height="330" rx="28" fill={edge} opacity={opacity} /></g>
      <g transform={ISO}>
        <rect width="170" height="330" rx="28" fill={fill} opacity={opacity} />
        {children}
      </g>
    </>
  )
}

const layers = [
  {
    label: 'Cases', href: '#products',
    art: (
      <Plate fill="#5563C4" edge="#3A459B">
        <rect x="16" y="16" width="66" height="66" rx="18" fill="#1B2152" />
        <circle cx="36" cy="36" r="12" fill="#DDE2F6" /><circle cx="62" cy="62" r="12" fill="#DDE2F6" />
      </Plate>
    ),
  },
  {
    label: 'Your data', href: '#services',
    art: (
      <Plate fill="#3E7F86" edge="#2A5C63">
        <rect x="22" y="26" width="58" height="58" rx="5" fill="#173A40" /><rect x="96" y="26" width="50" height="34" rx="4" fill="#173A40" />
        <rect x="96" y="74" width="50" height="50" rx="4" fill="#FFE0B5" /><rect x="22" y="104" width="58" height="26" rx="4" fill="#DDE2F6" />
        <path d="M34 150V300M52 150V280M70 150V300M96 144V250H146M96 270H146M110 144V230H146" stroke="#B5DCDD" strokeWidth="4" fill="none" />
      </Plate>
    ),
  },
  {
    label: 'Battery', href: '#services',
    art: (
      <Plate fill="#DDE2F6" edge="#A9B1DC">
        <rect x="20" y="84" width="130" height="200" rx="12" fill="#1B2152" />
        <path d="M92 124L58 192H84L74 246L114 172H88Z" fill="#F0A860" />
        <rect x="20" y="22" width="60" height="42" rx="8" fill="#A9B1DC" />
      </Plate>
    ),
  },
  {
    label: 'Websites, apps', href: '#web-design',
    art: (
      <Plate fill="#FFFFFF" edge="#A9B1DC">
        <rect x="9" y="9" width="152" height="312" rx="20" fill="#FFF" stroke="#1B2152" strokeWidth="6" />
        <rect x="24" y="30" width="44" height="11" rx="5" fill="#1B2152" /><rect x="118" y="30" width="28" height="11" rx="5" fill="#F0A860" />
        <rect x="24" y="54" width="122" height="92" rx="9" fill="#F0A860" /><circle cx="112" cy="100" r="25" fill="#FFE0B5" />
        <rect x="36" y="78" width="44" height="10" rx="5" fill="#FFF" /><rect x="36" y="96" width="32" height="10" rx="5" fill="#FFF" />
        <rect x="24" y="160" width="55" height="58" rx="8" fill="#DDE2F6" /><rect x="91" y="160" width="55" height="58" rx="8" fill="#DDE2F6" />
        <rect x="24" y="234" width="122" height="9" rx="4" fill="#1B2152" /><rect x="24" y="251" width="84" height="9" rx="4" fill="#A9B1DC" />
        <rect x="24" y="274" width="122" height="28" rx="14" fill="#1B2152" />
      </Plate>
    ),
  },
  {
    label: 'Glass', href: '#services',
    art: (
      <Plate fill="#E9F1FF" edge="#FFFFFF" opacity={0.62}>
        <rect x="2" y="2" width="166" height="326" rx="26" fill="none" stroke="#FFF" strokeWidth="4" />
        <path d="M170 74L122 96L98 72M122 96L104 142L64 150M104 142L128 186L170 194M128 186L112 226" stroke="#1B2152" strokeWidth="3" fill="none" strokeLinejoin="round" />
      </Plate>
    ),
  },
]

export default function ExplodedPhone() {
  return (
    <svg className="phone" viewBox="0 0 650 690" role="group" aria-label="A phone separated into layers, each linking to a service">
      {layers.map((l, i) => {
        const y = 412 - i * 100
        return (
          <g key={l.label} transform={`translate(296 ${y})`}>
            <a href={l.href} className="layer" style={{ '--from': `${(i - 2) * 82}px` }}>
              {l.art}
              <path className="leader" d="M140 91H172" />
              <text x="180" y="100">{l.label}</text>
            </a>
          </g>
        )
      })}
    </svg>
  )
}

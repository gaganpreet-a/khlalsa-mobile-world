export default function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Khalsa Mobile World home">
      <svg viewBox="4 4 86 86" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="86" height="86" rx="22" fill="#141B57" />
        <rect x="10" y="10" width="74" height="74" rx="18" fill="#FF8A14" />
        <rect x="24" y="22" width="46" height="50" rx="10" stroke="#FFF7ED" strokeWidth="4" />
        <path d="M35 35V58M35 45L52 35M35 45L52 58" stroke="#FFF7ED" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="47" cy="63" r="3.5" fill="#FFF7ED" />
      </svg>
      <span><b>Khalsa</b>Mobile World</span>
    </a>
  )
}

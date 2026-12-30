import { useEffect, useState } from 'react'
import Brand from './Brand.jsx'
import { nav } from '../data/content.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled || open ? ' solid' : ''}`} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap bar">
        <Brand />
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main" onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a className="button" href="#contact">Contact us</a>
        </nav>
      </div>
    </header>
  )
}

import Brand from './Brand.jsx'
import { contact, nav } from '../data/content.js'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <Brand />
        <nav aria-label="Footer">{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}<a href="#contact">Contact</a></nav>
        <p>{contact.city}<br />© {year} Khalsa Mobile World</p>
      </div>
    </footer>
  )
}

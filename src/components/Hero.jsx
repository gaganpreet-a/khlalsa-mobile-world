import { contact } from '../data/content.js'
import ExplodedPhone from './ExplodedPhone.jsx'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div>
          <h1>We fix phones. We build what runs on them.</h1>
          <p className="lead">
            Phones, repairs and accessories in Brampton, plus websites and mobile apps for local businesses.
          </p>
          <div className="actions">
            <a className="button" href={contact.phones[0].href}>Call {contact.phones[0].label}</a>
            <a className="button outline" href="#web-design">See website services</a>
          </div>
          <p className="note">Same-day repair service</p>
        </div>
        <ExplodedPhone />
      </div>
    </section>
  )
}

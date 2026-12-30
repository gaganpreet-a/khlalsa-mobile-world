import { webServices } from '../data/content.js'

export default function WebDesign() {
  return (
    <section className="web" id="web-design">
      <div className="wrap">
        <div className="web-top">
          <div>
            <h2>Web design for local businesses</h2>
            <p className="lead">
              Most customers will find you on a phone first. We design websites that load quickly, look right on every
              screen and make it easy to call, book or buy.
            </p>
            <a className="button" href="#contact">Ask for a website quote</a>
          </div>
          <figure>
            <div className="browser" aria-hidden="true">
              <div className="chrome"><i /><i /><i /><span>yourbusiness.ca</span></div>
              <div className="site">
                <div className="site-nav"><b>Maple Street Bakery</b><span>Menu</span><span>Visit</span></div>
                <div className="site-hero">
                  <div><strong>Fresh bread, every morning</strong><em>Order for pickup</em></div>
                  <svg viewBox="0 0 200 150">
                    <ellipse cx="100" cy="128" rx="92" ry="14" fill="#D98C45" />
                    <path d="M14 104C10 58 50 28 102 28S192 58 186 104C184 124 160 128 100 128S16 124 14 104Z" fill="#FFE6C4" />
                    <path d="M52 50C62 62 64 78 60 94M92 38C104 54 106 74 101 92M134 42C146 56 148 74 143 92" stroke="#C98243" strokeWidth="9" strokeLinecap="round" fill="none" />
                  </svg>
                </div>
                <div className="site-row"><span>Sourdough</span><span>Buns</span><span>Cakes</span></div>
              </div>
            </div>
            <figcaption>Example layout for a made-up bakery</figcaption>
          </figure>
        </div>
        <dl className="service-list">
          {webServices.map((s) => (
            <div key={s.title}><dt>{s.title}</dt><dd>{s.text}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

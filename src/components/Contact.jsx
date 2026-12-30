import { useState } from 'react'
import { contact, enquiryTypes } from '../data/content.js'

export default function Contact() {
  const [opened, setOpened] = useState(false)

  // There is no server: this opens the visitor's own email app with the message filled in.
  function handleSubmit(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const subject = `${f.topic} enquiry from ${f.name}`
    const body = `${f.message}\n\nName: ${f.name}\nPhone: ${f.phone || 'not given'}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Tell us what you need</h2>
          <p className="lead">A broken phone, a new one, a website or an app. Call us, or send a message.</p>
          <ul className="contact-list">
            {contact.phones.map((p) => <li key={p.href}><a className="big" href={p.href}>{p.label}</a></li>)}
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li>{contact.city}</li>
          </ul>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="topic">What is it about?</label>
          <select id="topic" name="topic">{enquiryTypes.map((t) => <option key={t}>{t}</option>)}</select>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" required />
          <label htmlFor="phone">Phone number (optional)</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="4" required />
          <button className="button" type="submit">Write the email</button>
          <p className="form-note" role="status">
            {opened
              ? `Your email app should now be open with the message ready to send. If it did not open, write to ${contact.email}.`
              : 'This opens your email app with the message filled in.'}
          </p>
        </form>
      </div>
    </section>
  )
}

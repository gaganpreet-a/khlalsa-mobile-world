import { steps } from '../data/content.js'

export default function Process() {
  return (
    <section className="process">
      <div className="wrap">
        <h2>How a website or app project works</h2>
        <ol>
          {steps.map((s) => (
            <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

import { repairs } from '../data/content.js'

export default function Repairs() {
  return (
    <section className="repairs" id="services">
      <div className="wrap">
        <h2>Repairs and support in the shop</h2>
        <div className="three">
          {repairs.map((r) => (
            <div key={r.title}><h3>{r.title}</h3><p>{r.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}

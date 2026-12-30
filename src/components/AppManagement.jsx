import { appServices } from '../data/content.js'

export default function AppManagement() {
  return (
    <section className="apps" id="app-management">
      <div className="wrap apps-grid">
        <div className="apps-head">
          <h2>App development and management</h2>
          <p className="lead">
            We create new apps for iPhone and Android, add features to the one you have, and get it all into the app
            stores.
          </p>
          <a className="button" href="#contact">Talk about your app</a>
        </div>
        <dl className="service-list two">
          {appServices.map((s) => (
            <div key={s.title}><dt>{s.title}</dt><dd>{s.text}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

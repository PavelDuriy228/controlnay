import { Link } from 'react-router-dom'

export function Hero({ title, description, action }) {
  return (
    <section className="hero" aria-labelledby="section-heading">
      <div className="hero-copy">
        <p className="eyebrow">ПРОСТРАНСТВО ДЛЯ НОВОГО</p>
        <h1 id="section-heading" tabIndex={-1}>{title}</h1>
        <p className="description">{description}</p>
        <Link className="button hero-action" to={action.path}>{action.label}</Link>
      </div>
      <div className="art" aria-hidden="true">
        <span className="art-panel" />
        <span className="art-circle" />
        <span className="art-circle art-circle--small" />
      </div>
    </section>
  )
}

import { Link, NavLink } from 'react-router-dom'
import { sections, studioName } from '../sections.js'

export function Header() {
  return (
    <header className="header">
      <Link className="brand" to={sections.studio.path}>{studioName}</Link>
      <nav className="nav" aria-label="Основная навигация">
        {Object.values(sections).map(({ path, title }) => (
          <NavLink key={path} to={path} end>{title}</NavLink>
        ))}
      </nav>
      <Link className="button header-action" to={sections.contact.path}>Начать</Link>
    </header>
  )
}

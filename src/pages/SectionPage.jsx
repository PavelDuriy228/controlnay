import { Hero } from '../components/Hero.jsx'
import { sections } from '../sections.js'

export function SectionPage({ section }) {
  return (
    <Hero
      title={section.title}
      description={section.description}
      action={{ path: sections.studio.path, label: sections.studio.title }}
    />
  )
}

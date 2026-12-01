import { FeatureCard } from '../components/FeatureCard.jsx'
import { Hero } from '../components/Hero.jsx'
import { sections } from '../sections.js'

const stages = ['Идея', 'Подход', 'Результат']

export function HomePage() {
  return (
    <>
      <Hero
        title={'Вдохновение\nв каждой детали'}
        description={'Откройте новые направления и познакомьтесь с тем, что мы\nподготовили для вас.'}
        action={{ path: sections.projects.path, label: 'Открыть каталог' }}
      />
      <ul className="cards" aria-label="Этапы">
        {stages.map((title, index) => (
          <FeatureCard key={title} number={index + 1} title={title} />
        ))}
      </ul>
    </>
  )
}

import { useEffect, useRef, useState } from 'react'
import { sectionDescriptions } from './settings.js'

const sectionLink = (index) => `#section-${index + 1}`
const twoDigits = (number) => String(number).padStart(2, '0')

function Header({ variant, activeIndex }) {
  return (
    <header className="header">
      <a className="brand" href={sectionLink(0)}>{variant.brand}</a>
      <nav className="nav" aria-label="Основная навигация">
        {variant.nav.map((label, index) => (
          <a
            key={index}
            href={sectionLink(index)}
            aria-current={index === activeIndex ? 'page' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
      <a className="button header-action" href={sectionLink(variant.nav.length - 1)}>
        {variant.headerAction}
      </a>
    </header>
  )
}

function HeroArtwork({ variant }) {
  if (variant.layout === 'feature') {
    return (
      <>
        <div className="feature" aria-hidden="true">
          <span className="feature-number">{variant.artNumber}</span>
          <span className="feature-label">{variant.artLabel}</span>
        </div>
        <div className="swatches" aria-hidden="true">
          <span />
          <span />
        </div>
      </>
    )
  }

  return (
    <div className={`art art--${variant.layout}`} aria-hidden="true">
      <span className="shape shape--first" />
      <span className="shape shape--second" />
      {variant.layout === 'caption'
        ? <span className="art-caption">{variant.artLabel}</span>
        : <span className="shape shape--third" />}
    </div>
  )
}

function getSectionIndex(count) {
  const index = Number(location.hash.match(/^#section-([1-9]\d*)$/)?.[1]) - 1
  return index >= 0 && index < count ? index : 0
}

function buttonInk(hex) {
  const rgb = hex.slice(1).match(/../g).map((part) => parseInt(part, 16) / 255)
  const linear = rgb.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
  const luminance = linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722
  return luminance > 0.179 ? '#111' : '#fff'
}

export function App({ variant, variantNumber, variantCount }) {
  const [activeIndex, setActiveIndex] = useState(() => getSectionIndex(variant.nav.length))
  const heading = useRef(null)
  const previousIndex = useRef(activeIndex)

  useEffect(() => {
    const updateSection = () => setActiveIndex(getSectionIndex(variant.nav.length))
    window.addEventListener('hashchange', updateSection)
    return () => window.removeEventListener('hashchange', updateSection)
  }, [variant.nav.length])

  useEffect(() => {
    if (previousIndex.current !== activeIndex) heading.current.focus({ preventScroll: true })
    previousIndex.current = activeIndex
  }, [activeIndex])

  const isHome = activeIndex === 0
  const sectionName = variant.nav[activeIndex].replaceAll('\n', ' ')
  const palette = Object.fromEntries(
    Object.entries(variant.palette).map(([name, value]) => [`--${name}`, value]),
  )
  const style = {
    ...palette,
    '--header-top': variant.lowerHeader ? 30 : 20,
    '--feature-left': variant.featureOffset ?? 51,
    '--title-size': variant.titleSize ?? 34,
    '--on-accent': buttonInk(variant.palette.accent),
    '--on-secondary': buttonInk(variant.palette.secondary),
  }

  return (
    <div className="site" style={style}>
      <div className="canvas">
        <Header variant={variant} activeIndex={activeIndex} />
        <main>
          <section className={`hero hero--${variant.layout}`} aria-labelledby="section-heading">
            <div className="hero-copy">
              <p className="eyebrow">{variant.eyebrow}</p>
              <h1 id="section-heading" tabIndex={-1} ref={heading}>
                {isHome ? variant.title : sectionName}
              </h1>
              <p className="description">
                {isHome ? variant.description : sectionDescriptions[activeIndex + 1] ??
                  `Здесь можно разместить информацию для раздела «${sectionName}».`}
              </p>
              <a className="button hero-action" href={sectionLink(isHome ? 1 : 0)}>
                {isHome ? variant.action : variant.nav[0].replaceAll('\n', ' ')}
              </a>
            </div>
            <HeroArtwork variant={variant} />
          </section>
          <ul className="cards" aria-label="Этапы">
            {variant.cards.map((label, index) => (
              <li key={index}>
                <span className="card-number">{twoDigits(index + 1)}</span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </main>        
      </div>
    </div>
  )
}

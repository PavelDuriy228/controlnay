import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Header } from './components/Header.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { SectionPage } from './pages/SectionPage.jsx'
import { sections, studioName } from './sections.js'

const sectionPages = Object.values(sections).slice(1)

export function App() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    const section = sectionPages.find(({ path }) => path === pathname)
    document.title = section ? `${section.title} — ${studioName}` : studioName
    if (previousPath.current !== pathname) {
      main.current.querySelector('h1')?.focus({ preventScroll: true })
      previousPath.current = pathname
    }
  }, [pathname])

  return (
    <div className="site">
      <div className="canvas">
        <Header />
        <main ref={main}>
          <Routes>
            <Route path={sections.studio.path} element={<HomePage />} />
            {sectionPages.map((section) => (
              <Route
                key={section.path}
                path={section.path}
                element={<SectionPage section={section} />}
              />
            ))}
            <Route path="*" element={<Navigate to={sections.studio.path} replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

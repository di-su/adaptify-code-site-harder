import { useEffect, type ComponentType } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Articles from './pages/Articles'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Services from './pages/Services'
import TeethWhitening from './pages/TeethWhitening'
import routes from './routes.json'

const pages: Record<string, ComponentType> = {
  '/': Home,
  '/services': Services,
  '/articles': Articles,
  '/articles/teeth-whitening-at-home-vs-at-the-dentist': TeethWhitening,
  '/contact': Contact,
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    const current = routes.find((route) => route.path === (pathname.replace(/\/$/, '') || '/'))
    if (!current) return
    document.title = current.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', current.description)
  }, [pathname])

  return (
    <>
      <header>
        <strong>Brightside Dental</strong>
        <nav>
          {routes.filter((route) => route.nav).map((route) => (
            <Link key={route.path} to={route.path}>{route.nav}</Link>
          ))}
        </nav>
      </header>
      <main>
        <Routes>
          {routes.map((route) => {
            const Page = pages[route.path]
            return <Route key={route.path} path={route.path} element={Page ? <Page /> : null} />
          })}
        </Routes>
      </main>
      <footer>Test site for Adaptify. Not a real business.</footer>
    </>
  )
}

export { pages }

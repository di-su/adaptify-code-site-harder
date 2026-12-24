import type { ComponentType } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Contact from './pages/Contact'
import Emergency from './pages/Emergency'
import Home from './pages/Home'
import Services from './pages/Services'
import routes from './routes.json'

const pages: Record<string, ComponentType> = {
  '/': Home,
  '/services': Services,
  '/emergency-appointments': Emergency,
  '/contact': Contact,
}

export default function App() {
  return (
    <>
      <header>
        <strong>Brightside Dental</strong>
        <nav>
          {routes.map((route) => (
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

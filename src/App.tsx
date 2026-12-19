import { useEffect, useState } from 'react'
import { Footer } from './components/Footer'
import { getViewFromLocation, type AppView } from './lib/routing'
import { HomePage } from './pages/HomePage'
import { PrivacyPage } from './pages/PrivacyPage'

function App() {
  const [view, setView] = useState<AppView>(() => getViewFromLocation())

  useEffect(() => {
    const syncView = () => {
      setView(getViewFromLocation())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    window.addEventListener('hashchange', syncView)
    window.addEventListener('popstate', syncView)
    return () => {
      window.removeEventListener('hashchange', syncView)
      window.removeEventListener('popstate', syncView)
    }
  }, [])

  useEffect(() => {
    document.title =
      view === 'privacy'
        ? 'Privacy Policy · Ranch Favorites · Rancher Dustin'
        : 'Ranch Favorites · Rancher Dustin'
  }, [view])

  return (
    <div className="page-shell">
      <div className="page-card">
        <main>{view === 'privacy' ? <PrivacyPage /> : <HomePage />}</main>
        <Footer />
      </div>
    </div>
  )
}

export default App

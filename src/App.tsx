import { useState, useEffect } from 'react'
import { sections } from './data/sections'
import { Sidebar } from './components/Sidebar'
import { HomeView } from './components/HomeView'
import { SectionView } from './components/SectionView'

function App() {
  const [activeId, setActiveId] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  const activeSection = sections.find((s) => s.id === activeId)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activeId])

  return (
    <div className="app">
      <header className="topbar">
        <button
          className="menu-toggle"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
        >
          <span />
          <span />
          <span />
        </button>
        <span className="topbar-title">Combat Mastery Handbook</span>
      </header>

      <Sidebar
        activeId={activeId}
        onSelect={setActiveId}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <main className="main-content">
        {activeId === 'home' ? (
          <HomeView onGetStarted={() => setActiveId('mindset')} />
        ) : activeSection ? (
          <SectionView section={activeSection} />
        ) : null}

        <footer className="site-footer">
          <p>NARAKA: BLADEPOINT — Combat Mastery Handbook</p>
          <p className="footer-sub">Squad operating system for evidence-based competitive play.</p>
        </footer>
      </main>
    </div>
  )
}

export default App

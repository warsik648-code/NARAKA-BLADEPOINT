import { sections } from '../data/sections'

interface SidebarProps {
  activeId: string
  onSelect: (id: string) => void
  mobileOpen: boolean
  onClose: () => void
}

export function Sidebar({ activeId, onSelect, mobileOpen, onClose }: SidebarProps) {
  const core = sections.filter((s) => s.category === 'core')
  const appendix = sections.filter((s) => s.category === 'appendix')
  const intro = sections.filter((s) => s.category === 'intro')

  const handleSelect = (id: string) => {
    onSelect(id)
    onClose()
  }

  return (
    <>
      <div className={`sidebar-overlay ${mobileOpen ? 'open' : ''}`} onClick={onClose} />
      <nav className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Handbook navigation">
        <div className="sidebar-brand">
          <span className="brand-mark">永</span>
          <div>
            <strong>NARAKA</strong>
            <span>Combat Handbook</span>
          </div>
        </div>

        <button className="nav-home" onClick={() => handleSelect('home')}>
          Overview
        </button>

        <div className="nav-group">
          <span className="nav-label">Core Doctrine</span>
          {core.map((s) => (
            <button
              key={s.id}
              className={`nav-item ${activeId === s.id ? 'active' : ''}`}
              onClick={() => handleSelect(s.id)}
            >
              <span className="nav-num">{String(s.number).padStart(2, '0')}</span>
              {s.title}
            </button>
          ))}
        </div>

        <div className="nav-group">
          <span className="nav-label">Appendices</span>
          {appendix.map((s) => (
            <button
              key={s.id}
              className={`nav-item ${activeId === s.id ? 'active' : ''}`}
              onClick={() => handleSelect(s.id)}
            >
              <span className="nav-num">{s.number}</span>
              {s.title.replace(/^Appendix [A-Z] — /, '')}
            </button>
          ))}
        </div>

        <div className="nav-group">
          <span className="nav-label">Reference</span>
          {intro.map((s) => (
            <button
              key={s.id}
              className={`nav-item ${activeId === s.id ? 'active' : ''}`}
              onClick={() => handleSelect(s.id)}
            >
              <span className="nav-num">38</span>
              Implementation
            </button>
          ))}
        </div>
      </nav>
    </>
  )
}

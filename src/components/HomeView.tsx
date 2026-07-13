import { LAYERS, TRANSLATIONS, HERO_CLUSTERS, MAPS, MODES } from '../data/types'
import { DataTable } from './BlockRenderer'

interface HomeViewProps {
  onGetStarted: () => void
}

export function HomeView({ onGetStarted }: HomeViewProps) {
  return (
    <div className="home-view">
      <section className="hero">
        <div className="hero-ornament" aria-hidden="true" />
        <p className="hero-eyebrow">Squad Operating System</p>
        <h1>
          NARAKA<span>:</span> BLADEPOINT
          <em>Combat Mastery Handbook</em>
        </h1>
        <p className="hero-lead">
          Replace drop, loot, and hope with a system that earns, measures, and improves victory
          probability. Every engagement moves through reconnaissance, intent analysis, enemy
          comparison, loadout preparation, quality assurance, deployment, measurement, and
          improvement.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={onGetStarted}>
            Start with Section 01
          </button>
          <a className="btn-ghost" href="#layers">
            Five Layers
          </a>
        </div>
      </section>

      <section className="home-section" id="layers">
        <h2>The Five Layers of Combat Operations</h2>
        <p className="section-intro">
          Strategy → Reconnaissance → Production → Quality Control → Measurement
        </p>
        <div className="layers-grid">
          {LAYERS.map((layer, i) => (
            <div className="layer-card" key={layer.name} style={{ '--i': i } as React.CSSProperties}>
              <span className="layer-index">{i + 1}</span>
              <h3>{layer.name}</h3>
              <p className="layer-meaning">{layer.meaning}</p>
              <p className="layer-use">{layer.use}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section">
        <h2>Framework Translations</h2>
        <p className="section-intro">
          SEO operations adapted into tactical combat operations for competitive squads.
        </p>
        <DataTable
          table={{
            headers: ['From', 'To', 'Note'],
            rows: TRANSLATIONS.map((t) => ({ From: t.from, To: t.to, Note: t.note })),
          }}
        />
      </section>

      <section className="home-section">
        <h2>Hero &amp; Weapon Clusters</h2>
        <div className="cluster-grid">
          {HERO_CLUSTERS.map((h) => (
            <div className="cluster-card" key={h.hero}>
              <span className="cluster-role">{h.role}</span>
              <h3>{h.hero}</h3>
              <p>{h.cluster}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section two-col">
        <div>
          <h2>Map Equivalents</h2>
          <DataTable
            table={{
              headers: ['Map', 'Equivalent'],
              rows: MAPS.map((m) => ({ Map: m.map, Equivalent: m.equivalent })),
            }}
          />
        </div>
        <div>
          <h2>Mode Translations</h2>
          <DataTable
            table={{
              headers: ['Mode', 'Equivalent'],
              rows: MODES.map((m) => ({ Mode: m.mode, Equivalent: m.equivalent })),
            }}
          />
        </div>
      </section>

      <section className="home-section cta-section">
        <h2>Squad Leader&apos;s Rule</h2>
        <blockquote>
          A completed match is not a completed combat task. The task is completed only when
          reconnaissance, quality checks, combo chains, placement verification, measurement, and an
          improvement date are recorded.
        </blockquote>
        <button className="btn-primary" onClick={onGetStarted}>
          Read the Full Handbook
        </button>
      </section>
    </div>
  )
}

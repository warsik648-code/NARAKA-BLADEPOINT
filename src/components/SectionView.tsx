import type { HandbookSection } from '../data/types'
import { BlockRenderer } from './BlockRenderer'

interface SectionViewProps {
  section: HandbookSection
}

export function SectionView({ section }: SectionViewProps) {
  const badge =
    section.category === 'appendix'
      ? `Appendix ${section.number}`
      : `Section ${String(section.number).padStart(2, '0')}`

  return (
    <article className="section-view" id={section.id}>
      <header className="section-header">
        <span className="section-badge">{badge}</span>
        <h2>{section.title}</h2>
        <p className="section-outcome">{section.outcome}</p>
      </header>
      <div className="section-body">
        {section.blocks.map((block, i) => (
          <BlockRenderer key={i} block={block} />
        ))}
      </div>
    </article>
  )
}

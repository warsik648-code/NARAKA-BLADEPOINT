import type { HandbookBlock, HandbookTable } from '../data/types'

export function DataTable({ table }: { table: HandbookTable }) {
  const keys = table.headers

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {keys.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i}>
              {keys.map((k) => (
                <td key={k}>{row[k] ?? '—'}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function BlockRenderer({ block }: { block: HandbookBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <p className="prose">{block.content}</p>
    case 'heading':
      return <h3 className="section-subhead">{block.content}</h3>
    case 'list':
      return (
        <ul className="prose-list">
          {block.items?.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )
    case 'rule':
      return (
        <div className="rule-box">
          <span className="rule-label">{block.label}</span>
          <p>{block.content}</p>
        </div>
      )
    case 'callout':
      return (
        <div className="callout-box">
          <span className="callout-label">{block.label}</span>
          <p>{block.content}</p>
        </div>
      )
    case 'table':
      return block.table ? <DataTable table={block.table} /> : null
    case 'link-list':
      return (
        <ul className="link-list">
          {block.links?.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )
    default:
      return null
  }
}

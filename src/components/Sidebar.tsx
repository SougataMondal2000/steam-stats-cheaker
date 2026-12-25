'use client'

import type { EndpointDef } from '@/lib/endpoints'
import styles from './Sidebar.module.css'

interface Props {
  endpoints: EndpointDef[]
  activeId: string
  onSelect: (id: string) => void
}

export default function Sidebar({ endpoints, activeId, onSelect }: Props) {
  return (
    <nav className={styles.sidebar}>
      <div className={styles.sectionLabel}>Endpoints</div>
      {endpoints.map((ep) => (
        <button
          key={ep.id}
          className={`${styles.item} ${ep.id === activeId ? styles.active : ''}`}
          onClick={() => onSelect(ep.id)}
        >
          <span className={styles.method}>GET</span>
          <span className={styles.name}>{ep.title}</span>
          {ep.requiresKey && <span className={styles.lock} title="Requires API key">🔑</span>}
        </button>
      ))}
    </nav>
  )
}

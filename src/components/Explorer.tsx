'use client'

import { useState } from 'react'
import { ENDPOINTS } from '@/lib/endpoints'
import Sidebar from '@/components/Sidebar'
import EndpointPanel from '@/components/EndpointPanel'
import styles from './Explorer.module.css'

export default function Explorer() {
  const [activeId, setActiveId] = useState(ENDPOINTS[0].id)
  const active = ENDPOINTS.find((e) => e.id === activeId) ?? ENDPOINTS[0]

  return (
    <div className={styles.explorer}>
      <Sidebar endpoints={ENDPOINTS} activeId={activeId} onSelect={setActiveId} />
      <EndpointPanel key={activeId} endpoint={active} />
    </div>
  )
}

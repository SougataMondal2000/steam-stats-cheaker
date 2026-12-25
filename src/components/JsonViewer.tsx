'use client'

interface Props {
  data: unknown
}

function tokenize(json: string): React.ReactNode[] {
  const regex = /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g
  const nodes: React.ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = regex.exec(json)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(json.slice(lastIndex, match.index))
    }

    const token = match[0]
    let color: string

    if (/^"/.test(token)) {
      color = /:$/.test(token) ? 'var(--steam-blue)' : 'var(--steam-green)'
    } else if (/true|false/.test(token)) {
      color = 'var(--steam-teal)'
    } else if (token === 'null') {
      color = 'var(--steam-red)'
    } else {
      color = 'var(--steam-amber)'
    }

    nodes.push(
      <span key={match.index} style={{ color }}>
        {token}
      </span>
    )
    lastIndex = regex.lastIndex
  }

  if (lastIndex < json.length) {
    nodes.push(json.slice(lastIndex))
  }

  return nodes
}

export default function JsonViewer({ data }: Props) {
  const pretty = JSON.stringify(data, null, 2)
  const tokens = tokenize(pretty)

  return (
    <pre
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        lineHeight: 1.6,
        color: 'var(--steam-text)',
        whiteSpace: 'pre',
        overflowX: 'auto',
      }}
    >
      {tokens}
    </pre>
  )
}

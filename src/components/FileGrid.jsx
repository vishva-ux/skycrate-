import React, { useState } from 'react'

const s = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: 12, marginBottom: 32,
  },
  card: (selected) => ({
    background: selected ? '#e0f2fe' : '#fff',
    border: `1px solid ${selected ? '#0ea5e9' : '#c8dcea'}`,
    borderRadius: 12, padding: '16px 14px 14px',
    cursor: 'pointer', transition: 'all 0.15s',
    position: 'relative',
    boxShadow: selected ? '0 0 0 3px #e0f2fe' : 'none',
  }),
  icon: { fontSize: 32, marginBottom: 10, display: 'block' },
  name: {
    fontSize: 12.5, fontWeight: 500, color: '#0c1a2e',
    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: 4,
  },
  meta: { fontSize: 11, color: '#5b7a99' },
  sharedBadge: {
    position: 'absolute', top: 8, right: 8,
    width: 18, height: 18, background: '#e0f2fe',
    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 10, color: '#0ea5e9',
  },
}

export default function FileGrid({ folders, onToast }) {
  const [selected, setSelected] = useState(null)

  const handleClick = (folder) => {
    setSelected(selected === folder.id ? null : folder.id)
    onToast(`📁 Opened: ${folder.name}`)
  }

  return (
    <div style={s.grid}>
      {folders.map(f => (
        <div
          key={f.id}
          style={s.card(selected === f.id)}
          onClick={() => handleClick(f)}
        >
          {f.shared && (
            <div style={s.sharedBadge}>
              <i className="ti ti-share" style={{ fontSize: 10 }} />
            </div>
          )}
          <span style={s.icon}>{f.icon}</span>
          <div style={s.name}>{f.name}</div>
          <div style={s.meta}>{f.files}</div>
        </div>
      ))}
    </div>
  )
}

import React, { useState } from 'react'

const s = {
  list: { display: 'flex', flexDirection: 'column', gap: 2, marginBottom: 32 },
  row: (hovered) => ({
    display: 'flex', alignItems: 'center', gap: 12,
    background: hovered ? '#f0f9ff' : '#fff',
    border: `1px solid ${hovered ? '#c8dcea' : 'transparent'}`,
    borderRadius: 8, padding: '10px 14px',
    cursor: 'pointer', transition: 'all 0.15s', fontSize: 13,
  }),
  rowIcon: { fontSize: 20, flexShrink: 0 },
  rowName: { flex: 1, fontWeight: 500, color: '#0c1a2e' },
  rowSize: { width: 70, color: '#5b7a99', textAlign: 'right' },
  rowDate: { width: 120, color: '#5b7a99', textAlign: 'right', fontSize: 12 },
  rowActions: (hovered) => ({
    display: 'flex', gap: 4,
    opacity: hovered ? 1 : 0, transition: 'opacity 0.15s',
  }),
  actionBtn: {
    background: 'transparent', border: 'none', cursor: 'pointer',
    color: '#5b7a99', fontSize: 15, padding: '2px 5px',
    borderRadius: 5, transition: 'all 0.1s',
  },
}

export default function FileList({ files, onToast }) {
  const [hovered, setHovered] = useState(null)

  return (
    <div style={s.list}>
      {files.map(f => (
        <div
          key={f.id}
          style={s.row(hovered === f.id)}
          onMouseEnter={() => setHovered(f.id)}
          onMouseLeave={() => setHovered(null)}
        >
          <span style={s.rowIcon}>{f.icon}</span>
          <span style={s.rowName}>{f.name}</span>
          <span style={s.rowSize}>{f.size}</span>
          <span style={s.rowDate}>{f.date}</span>
          <span style={s.rowActions(hovered === f.id)}>
            <button style={s.actionBtn} title="Share"    onClick={() => onToast(`🔗 Sharing ${f.name}`)}>
              <i className="ti ti-share" />
            </button>
            <button style={s.actionBtn} title="Download" onClick={() => onToast(`⬇️ Downloading ${f.name}`)}>
              <i className="ti ti-download" />
            </button>
            <button style={s.actionBtn} title="More"     onClick={() => onToast('More options')}>
              <i className="ti ti-dots" />
            </button>
          </span>
        </div>
      ))}
    </div>
  )
}

import React from 'react'

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso)
  if (diff < 60000) return 'Just now'
  if (diff < 3600000) return Math.floor(diff / 60000) + ' min ago'
  if (diff < 86400000) return Math.floor(diff / 3600000) + ' hr ago'
  if (diff < 172800000) return 'Yesterday'
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

function fileIcon(name) {
  const ext = (name || '').split('.').pop().toLowerCase()
  if (['jpg','jpeg','png','gif','webp'].includes(ext)) return '🖼️'
  if (['mp4','mov','avi'].includes(ext)) return '🎬'
  if (['mp3','wav','flac'].includes(ext)) return '🎵'
  if (['pdf'].includes(ext)) return '📋'
  if (['doc','docx'].includes(ext)) return '📄'
  if (['xls','xlsx'].includes(ext)) return '📊'
  return '📝'
}

const s = {
  list: { display: 'flex', flexDirection: 'column' },
  item: {
    display: 'flex', alignItems: 'center', gap: 12,
    padding: '10px 0', borderBottom: '1px solid #f0f9ff', fontSize: 13,
  },
  icon: { fontSize: 18, flexShrink: 0 },
  text: { flex: 1, color: '#0c1a2e' },
  bold: { fontWeight: 500 },
  time: { fontSize: 11.5, color: '#5b7a99', flexShrink: 0 },
  empty: { color: '#5b7a99', fontSize: 13, padding: '16px 0' },
}

export default function ActivityFeed({ files = [] }) {
  if (!files.length) return <div style={s.empty}>No activity yet. Upload your first file!</div>

  const recent = files.slice(0, 5)

  return (
    <div style={s.list}>
      {recent.map(f => (
        <div key={f.id} style={s.item}>
          <span style={s.icon}>{fileIcon(f.name)}</span>
          <div style={s.text}>
            You uploaded <span style={s.bold}>{f.name}</span>
          </div>
          <span style={s.time}>{timeAgo(f.created_at)}</span>
        </div>
      ))}
    </div>
  )
}

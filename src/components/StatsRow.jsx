import React from 'react'

const s = {
  row: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 },
  card: { background: '#fff', border: '1px solid #c8dcea', borderRadius: 12, padding: 16 },
  icon: (bg, color) => ({
    width: 36, height: 36, borderRadius: 9, marginBottom: 10,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 18, background: bg, color,
  }),
  val: { fontSize: 22, fontWeight: 600, fontFamily: "'Space Mono', monospace", color: '#0c1a2e' },
  lbl: { fontSize: 12, color: '#5b7a99', marginTop: 2 },
}

function countByType(files, exts) {
  return files.filter(f => exts.some(e => f.name?.toLowerCase().endsWith(e))).length
}

export default function StatsRow({ files = [] }) {
  const photos = countByType(files, ['.jpg','.jpeg','.png','.gif','.webp','.svg'])
  const docs   = countByType(files, ['.pdf','.doc','.docx','.txt','.md','.xls','.xlsx','.ppt','.pptx'])
  const audio  = countByType(files, ['.mp3','.wav','.flac','.aac','.ogg'])
  const total  = files.length

  const stats = [
    { icon: 'ti-files',     bg: '#e0f2fe', color: '#0ea5e9', val: total,  label: 'Total files'  },
    { icon: 'ti-photo',     bg: '#dcfce7', color: '#22c55e', val: photos, label: 'Photos'       },
    { icon: 'ti-file-text', bg: '#fef3c7', color: '#f59e0b', val: docs,   label: 'Documents'    },
    { icon: 'ti-music',     bg: '#f3e8ff', color: '#a855f7', val: audio,  label: 'Audio'        },
  ]

  return (
    <div style={s.row}>
      {stats.map(st => (
        <div key={st.label} style={s.card}>
          <div style={s.icon(st.bg, st.color)}><i className={'ti ' + st.icon} /></div>
          <div style={s.val}>{st.val}</div>
          <div style={s.lbl}>{st.label}</div>
        </div>
      ))}
    </div>
  )
}

import React, { useState } from 'react'
import { supabase } from '../supabase'

function fileIcon(name) {
  const ext = (name || '').split('.').pop().toLowerCase()
  if (['jpg','jpeg','png','gif','webp','svg'].includes(ext)) return '🖼️'
  if (['mp4','mov','avi','mkv'].includes(ext)) return '🎬'
  if (['mp3','wav','flac','aac'].includes(ext)) return '🎵'
  if (['pdf'].includes(ext)) return '📋'
  if (['doc','docx'].includes(ext)) return '📄'
  if (['xls','xlsx'].includes(ext)) return '📊'
  if (['zip','rar','7z'].includes(ext)) return '📦'
  return '📝'
}

function formatSize(bytes) {
  if (!bytes) return '—'
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  const now = new Date()
  const diff = now - d
  if (diff < 60000) return 'Just now'
  if (diff < 3600000) return Math.floor(diff / 60000) + ' min ago'
  if (diff < 86400000) return Math.floor(diff / 3600000) + ' hr ago'
  if (diff < 172800000) return 'Yesterday'
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

const s = {
  empty: {
    textAlign: 'center', padding: '48px 20px',
    color: '#5b7a99', fontSize: 14,
  },
  emptyIcon: { fontSize: 40, display: 'block', marginBottom: 12 },
  list: { display: 'flex', flexDirection: 'column', gap: 2 },
  row: (hovered) => ({
    display: 'flex', alignItems: 'center', gap: 12,
    background: hovered ? '#f0f9ff' : '#fff',
    border: `1px solid ${hovered ? '#c8dcea' : 'transparent'}`,
    borderRadius: 8, padding: '10px 14px',
    cursor: 'default', transition: 'all 0.15s', fontSize: 13,
  }),
  icon: { fontSize: 22, flexShrink: 0 },
  name: { flex: 1, fontWeight: 500, color: '#0c1a2e', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  size: { width: 70, color: '#5b7a99', textAlign: 'right', fontSize: 12 },
  date: { width: 110, color: '#5b7a99', textAlign: 'right', fontSize: 12 },
  actions: (show) => ({ display: 'flex', gap: 4, opacity: show ? 1 : 0, transition: 'opacity 0.15s' }),
  actionBtn: (danger) => ({
    background: 'transparent', border: 'none', cursor: 'pointer',
    color: danger ? '#ef4444' : '#5b7a99', fontSize: 15,
    padding: '3px 6px', borderRadius: 5, transition: 'all 0.1s',
    fontFamily: "'DM Sans', sans-serif",
  }),
  loadingRow: {
    display: 'flex', alignItems: 'center', gap: 12,
    padding: '10px 14px', borderRadius: 8,
    background: '#f8fafc', marginBottom: 4,
  },
  skeleton: (w) => ({
    height: 12, width: w, borderRadius: 6,
    background: 'linear-gradient(90deg, #e0f2fe 25%, #bae6fd 50%, #e0f2fe 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
  }),
}

export default function RealFileList({ files, loading, onDelete, onToast }) {
  const [hovered, setHovered] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const handleDownload = async (file) => {
    onToast(`⬇️ Preparing download for ${file.name}...`)
    const { data, error } = await supabase.storage
      .from('files')
      .createSignedUrl(file.path, 60)
    if (error) { onToast('❌ Download failed'); return }
    const a = document.createElement('a')
    a.href = data.signedUrl
    a.download = file.name
    a.click()
  }

  const handleDelete = async (file) => {
    if (!window.confirm(`Delete "${file.name}"?`)) return
    setDeleting(file.id)
    const { error: storageErr } = await supabase.storage
      .from('files')
      .remove([file.path])
    if (storageErr) { onToast('❌ Delete failed'); setDeleting(null); return }
    await supabase.from('files').delete().eq('id', file.id)
    onToast(`🗑️ ${file.name} deleted`)
    setDeleting(null)
    onDelete()
  }

  if (loading) return (
    <div>
      {[1,2,3,4].map(i => (
        <div key={i} style={s.loadingRow}>
          <div style={s.skeleton(24)} />
          <div style={s.skeleton('40%')} />
          <div style={{ flex: 1 }} />
          <div style={s.skeleton(60)} />
        </div>
      ))}
      <style>{`@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }`}</style>
    </div>
  )

  if (!files.length) return (
    <div style={s.empty}>
      <span style={s.emptyIcon}>📭</span>
      No files yet. Upload something to get started!
    </div>
  )

  return (
    <div style={s.list}>
      {files.map(f => (
        <div
          key={f.id}
          style={s.row(hovered === f.id)}
          onMouseEnter={() => setHovered(f.id)}
          onMouseLeave={() => setHovered(null)}
        >
          <span style={s.icon}>{fileIcon(f.name)}</span>
          <span style={s.name}>{f.name}</span>
          <span style={s.size}>{formatSize(f.size)}</span>
          <span style={s.date}>{formatDate(f.created_at)}</span>
          <span style={s.actions(hovered === f.id)}>
            <button
              style={s.actionBtn(false)}
              title="Download"
              onClick={() => handleDownload(f)}
            >
              <i className="ti ti-download" />
            </button>
            <button
              style={s.actionBtn(true)}
              title="Delete"
              disabled={deleting === f.id}
              onClick={() => handleDelete(f)}
            >
              {deleting === f.id
                ? <i className="ti ti-loader" style={{ animation: 'spin 1s linear infinite' }} />
                : <i className="ti ti-trash" />
              }
            </button>
          </span>
        </div>
      ))}
      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </div>
  )
}

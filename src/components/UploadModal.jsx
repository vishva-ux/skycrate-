import React, { useState, useRef } from 'react'
import { supabase } from '../supabase'

const s = {
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(12,26,46,0.5)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 5000, backdropFilter: 'blur(3px)',
  },
  modal: {
    background: '#fff', borderRadius: 16, padding: '32px',
    width: '100%', maxWidth: 440, boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
  },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  title: { fontSize: 17, fontWeight: 600, color: '#0c1a2e' },
  close: { background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: '#5b7a99' },
  dropzone: (drag) => ({
    border: '2px dashed ' + (drag ? '#0ea5e9' : '#c8dcea'),
    borderRadius: 12, padding: '36px 20px', textAlign: 'center',
    background: drag ? '#e0f2fe' : '#f0f9ff',
    cursor: 'pointer', transition: 'all 0.2s', marginBottom: 20,
  }),
  fileList: { display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 },
  fileItem: {
    display: 'flex', alignItems: 'center', gap: 10,
    background: '#f0f9ff', borderRadius: 8, padding: '10px 12px',
  },
  fileName: { flex: 1, fontSize: 13, fontWeight: 500, color: '#0c1a2e', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  fileSize: { fontSize: 11, color: '#5b7a99' },
  removeBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontSize: 16 },
  progress: { height: 4, background: '#e0f2fe', borderRadius: 99, overflow: 'hidden', marginBottom: 4 },
  progressFill: (pct) => ({ height: '100%', width: pct + '%', background: '#0ea5e9', transition: 'width 0.3s', borderRadius: 99 }),
  progressText: { fontSize: 11.5, color: '#5b7a99', marginBottom: 16 },
  btn: (disabled) => ({
    width: '100%', padding: '11px', borderRadius: 9,
    background: disabled ? '#c8dcea' : '#0ea5e9',
    color: '#fff', border: 'none', fontSize: 14, fontWeight: 600,
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: "'DM Sans', sans-serif",
  }),
  error: { fontSize: 12.5, color: '#ef4444', marginBottom: 12, background: '#fef2f2', padding: '10px 12px', borderRadius: 8, wordBreak: 'break-all' },
  debug: { fontSize: 11, color: '#5b7a99', marginBottom: 12, background: '#f0f9ff', padding: '8px 12px', borderRadius: 8, wordBreak: 'break-all' },
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

export default function UploadModal({ onClose, onUploaded, userId }) {
  const [files, setFiles] = useState([])
  const [drag, setDrag] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')
  const [debugInfo, setDebugInfo] = useState('')
  const inputRef = useRef()

  const addFiles = (newFiles) => setFiles(prev => [...prev, ...Array.from(newFiles)])

  const handleDrop = (e) => {
    e.preventDefault(); setDrag(false)
    addFiles(e.dataTransfer.files)
  }

  const upload = async () => {
    if (!files.length) return
    setUploading(true); setError(''); setDebugInfo(''); setProgress(0)

    const { data: { session } } = await supabase.auth.getSession()
    const currentUserId = session?.user?.id

    setDebugInfo('UserID: ' + currentUserId)

    if (!currentUserId) {
      setError('Not logged in. Please refresh and log in again.')
      setUploading(false)
      return
    }

    let done = 0
    for (const file of files) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
      const path = currentUserId + '/' + Date.now() + '_' + safeName

      const { error: upErr } = await supabase.storage
        .from('files')
        .upload(path, file, { upsert: true })

      if (upErr) {
        setError('Storage error: ' + upErr.message)
        setUploading(false)
        return
      }

      const { data: insertData, error: dbErr } = await supabase
        .from('files')
        .insert({
          user_id: currentUserId,
          name: file.name,
          size: file.size,
          type: file.type || 'application/octet-stream',
          path: path,
        })
        .select()

      if (dbErr) {
        setError('DB error: ' + dbErr.message + ' | Code: ' + dbErr.code + ' | Details: ' + dbErr.details)
        setUploading(false)
        return
      }

      done++
      setProgress(Math.round((done / files.length) * 100))
    }

    setUploading(false)
    onUploaded()
    onClose()
  }

  return (
    <div style={s.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={s.modal}>
        <div style={s.header}>
          <div style={s.title}>Upload files</div>
          <button style={s.close} onClick={onClose}>✕</button>
        </div>

        <div
          style={s.dropzone(drag)}
          onDragOver={e => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current.click()}
        >
          <div style={{ fontSize: 32, marginBottom: 10 }}>☁️</div>
          <div style={{ fontSize: 14, color: '#5b7a99', marginBottom: 6 }}>Drag & drop files here</div>
          <div style={{ fontSize: 12, color: '#5b7a99' }}>or click to browse · Any file type · Max 50MB</div>
        </div>

        <input ref={inputRef} style={{ display: 'none' }} type="file" multiple onChange={e => addFiles(e.target.files)} />

        {files.length > 0 && (
          <div style={s.fileList}>
            {files.map((f, i) => (
              <div key={i} style={s.fileItem}>
                <span style={s.fileName}>{f.name}</span>
                <span style={s.fileSize}>{formatSize(f.size)}</span>
                <button style={s.removeBtn} onClick={() => setFiles(files.filter((_, j) => j !== i))}>✕</button>
              </div>
            ))}
          </div>
        )}

        {uploading && (
          <>
            <div style={s.progress}><div style={s.progressFill(progress)} /></div>
            <div style={s.progressText}>Uploading... {progress}%</div>
          </>
        )}

        {debugInfo && <div style={s.debug}>🔍 {debugInfo}</div>}
        {error && <div style={s.error}>⚠️ {error}</div>}

        <button
          style={s.btn(!files.length || uploading)}
          onClick={upload}
          disabled={!files.length || uploading}
        >
          {uploading ? 'Uploading ' + progress + '%...' : 'Upload ' + (files.length ? files.length + ' file' + (files.length > 1 ? 's' : '') : '')}
        </button>
      </div>
    </div>
  )
}
import React, { useState, useRef, useEffect } from 'react'
import { supabase } from '../supabase'

const s = {
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(12,26,46,0.5)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 5000, backdropFilter: 'blur(3px)',
  },
  modal: {
    background: '#fff', borderRadius: 16, padding: '32px',
    width: '100%', maxWidth: 380, boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
  },
  title: { fontSize: 17, fontWeight: 600, color: '#0c1a2e', marginBottom: 20 },
  label: { fontSize: 12.5, fontWeight: 500, color: '#0c1a2e', marginBottom: 6, display: 'block' },
  input: {
    width: '100%', padding: '10px 14px', borderRadius: 9,
    border: '1.5px solid #0ea5e9', fontSize: 14,
    fontFamily: "'DM Sans', sans-serif", color: '#0c1a2e',
    outline: 'none', marginBottom: 20, boxSizing: 'border-box',
  },
  btns: { display: 'flex', gap: 10 },
  btn: (primary) => ({
    flex: 1, padding: '10px', borderRadius: 9, fontSize: 14, fontWeight: 600,
    cursor: 'pointer', border: primary ? 'none' : '1.5px solid #c8dcea',
    background: primary ? '#0ea5e9' : 'transparent',
    color: primary ? '#fff' : '#5b7a99',
    fontFamily: "'DM Sans', sans-serif",
  }),
}

export default function NewFolderModal({ onClose, onCreated, userId }) {
  const [name, setName] = useState('Untitled folder')
  const [loading, setLoading] = useState(false)
  const inputRef = useRef()

  useEffect(() => {
    inputRef.current?.select()
  }, [])

  const create = async () => {
    if (!name.trim()) return
    setLoading(true)
    await supabase.from('folders').insert({ user_id: userId, name: name.trim() })
    setLoading(false)
    onCreated(name.trim())
    onClose()
  }

  return (
    <div style={s.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={s.modal}>
        <div style={s.title}>📁 New folder</div>
        <label style={s.label}>Folder name</label>
        <input
          ref={inputRef}
          style={s.input}
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && create()}
        />
        <div style={s.btns}>
          <button style={s.btn(false)} onClick={onClose}>Cancel</button>
          <button style={s.btn(true)} onClick={create} disabled={loading}>
            {loading ? 'Creating...' : 'Create folder'}
          </button>
        </div>
      </div>
    </div>
  )
}

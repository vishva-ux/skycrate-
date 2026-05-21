import React from 'react'

const styles = {
  toast: {
    position: 'fixed', bottom: 28, right: 28,
    background: '#0c1a2e', color: '#fff',
    padding: '12px 20px', borderRadius: 12,
    fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 10,
    zIndex: 9999, maxWidth: 320,
    transition: 'all 0.3s cubic-bezier(.4,0,.2,1)',
    boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
  },
  hidden: { transform: 'translateY(80px)', opacity: 0, pointerEvents: 'none' },
  visible: { transform: 'translateY(0)', opacity: 1 },
}

export default function Toast({ msg, visible }) {
  return (
    <div style={{ ...styles.toast, ...(visible ? styles.visible : styles.hidden) }}>
      <i className="ti ti-check" style={{ fontSize: 18, color: '#22c55e' }} />
      <span>{msg}</span>
    </div>
  )
}

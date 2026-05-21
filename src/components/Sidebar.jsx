import React from 'react'
import { NAV_ITEMS, WORKSPACE_ITEMS } from '../data'

const s = {
  sidebar: {
    width: 220, background: '#0c1a2e', display: 'flex',
    flexDirection: 'column', padding: '20px 0', flexShrink: 0, height: '100%',
  },
  logo: {
    padding: '0 18px 22px', fontFamily: "'Space Mono', monospace",
    fontSize: 18, fontWeight: 700, color: '#fff', letterSpacing: '-0.5px',
    display: 'flex', alignItems: 'center', gap: 9,
    borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 16,
  },
  logoIcon: {
    width: 30, height: 30, background: '#0ea5e9', borderRadius: 8,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15,
  },
  section: { padding: '0 10px', marginBottom: 24 },
  label: {
    fontSize: 10, fontWeight: 600, letterSpacing: '1.2px',
    textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)',
    padding: '0 8px', marginBottom: 6,
  },
  item: (active) => ({
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '8px 10px', borderRadius: 8, fontSize: 13.5,
    color: active ? '#fff' : 'rgba(255,255,255,0.6)',
    background: active ? '#0ea5e9' : 'transparent',
    cursor: 'pointer', transition: 'all 0.15s', marginBottom: 2, border: 'none',
    width: '100%', textAlign: 'left', fontFamily: "'DM Sans', sans-serif",
  }),
  badge: (active) => ({
    marginLeft: 'auto', borderRadius: 20, padding: '1px 7px',
    fontSize: 11, fontWeight: 600,
    background: active ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.15)',
  }),
  storageBox: {
    margin: '0 10px 10px', background: 'rgba(255,255,255,0.05)',
    borderRadius: 10, padding: 12,
  },
  storageLabel: {
    fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 8,
    display: 'flex', justifyContent: 'space-between',
  },
  storageLabelVal: { color: 'rgba(255,255,255,0.75)', fontWeight: 500 },
  storageBar: { height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 99, overflow: 'hidden', marginBottom: 6 },
  storageFill: { height: '100%', width: '62%', borderRadius: 99, background: 'linear-gradient(90deg, #0ea5e9, #38bdf8)' },
  storageSub: { fontSize: 10.5, color: 'rgba(255,255,255,0.3)' },
  userBox: {
    margin: '0 10px', padding: '10px',
    borderTop: '1px solid rgba(255,255,255,0.08)',
    display: 'flex', alignItems: 'center', gap: 10,
  },
  avatarCircle: {
    width: 32, height: 32, borderRadius: '50%', background: '#a855f7',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 12, fontWeight: 600, color: '#fff', flexShrink: 0,
  },
  userName: { fontSize: 13, color: 'rgba(255,255,255,0.75)', fontWeight: 500 },
  signOutBtn: {
    marginLeft: 'auto', background: 'none', border: 'none',
    color: 'rgba(255,255,255,0.3)', cursor: 'pointer', fontSize: 16,
    padding: 2, transition: 'color 0.15s',
  },
}

export default function Sidebar({ activeNav, onNav, onToast, userName, userInitials, onSignOut, fileCount }) {
  return (
    <div style={s.sidebar}>
      <div style={s.logo}>
        <div style={s.logoIcon}>☁</div>
        SkyCrate
      </div>

      <div style={s.section}>
        <div style={s.label}>Files</div>
        {NAV_ITEMS.map(item => (
          <button key={item.id} style={s.item(activeNav === item.id)} onClick={() => onNav(item.id)}>
            <i className={'ti ' + item.icon} style={{ fontSize: 16 }} />
            {item.label}
            {item.id === 'files'
              ? <span style={s.badge(activeNav === item.id)}>{fileCount}</span>
              : item.badge
                ? <span style={s.badge(activeNav === item.id)}>{item.badge}</span>
                : null
            }
          </button>
        ))}
      </div>

      <div style={s.section}>
        <div style={s.label}>Workspace</div>
        {WORKSPACE_ITEMS.map(item => (
          <button key={item.id} style={s.item(false)} onClick={() => onToast(item.label + ' coming soon!')}>
            <i className={'ti ' + item.icon} style={{ fontSize: 16 }} />
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      <div style={s.storageBox}>
        <div style={s.storageLabel}>Storage <span style={s.storageLabelVal}>18.6 / 30 GB</span></div>
        <div style={s.storageBar}><div style={s.storageFill} /></div>
        <div style={s.storageSub}>62% used · 11.4 GB free</div>
      </div>

      <div style={s.userBox}>
        <div style={s.avatarCircle}>{userInitials || 'YO'}</div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{userName}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>Free plan</div>
        </div>
        <button style={s.signOutBtn} title="Sign out" onClick={onSignOut}>
          <i className="ti ti-logout" />
        </button>
      </div>
    </div>
  )
}

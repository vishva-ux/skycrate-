import React from 'react'

const NAV_LABELS = {
  files: 'All Files', recent: 'Recent', shared: 'Shared with me',
  starred: 'Starred', trash: 'Trash',
}

const s = {
  bar: {
    background: '#fff', borderBottom: '1px solid #c8dcea',
    padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0,
  },
  bread: { flex: 1, fontSize: 13, color: '#5b7a99', display: 'flex', alignItems: 'center', gap: 6 },
  search: {
    display: 'flex', alignItems: 'center', gap: 8,
    background: '#f0f9ff', border: '1px solid #c8dcea',
    borderRadius: 8, padding: '7px 12px', fontSize: 13, color: '#5b7a99', width: 230,
  },
  actions: { display: 'flex', alignItems: 'center', gap: 10 },
  syncBadge: {
    display: 'inline-flex', alignItems: 'center', gap: 5,
    fontSize: 11, padding: '4px 9px', borderRadius: 99, fontWeight: 500,
    background: '#dcfce7', color: '#15803d',
  },
  dot: { width: 6, height: 6, borderRadius: '50%', background: '#22c55e' },
  btn: (primary) => ({
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '7px 14px', borderRadius: 8, fontSize: 13, fontWeight: 500,
    cursor: 'pointer', border: primary ? 'none' : '1px solid #c8dcea',
    background: primary ? '#0ea5e9' : 'transparent',
    color: primary ? '#fff' : '#5b7a99',
    fontFamily: "'DM Sans', sans-serif", transition: 'all 0.15s',
  }),
  viewToggle: {
    display: 'flex', background: '#f0f9ff',
    border: '1px solid #c8dcea', borderRadius: 8, overflow: 'hidden',
  },
  viewBtn: (active) => ({
    padding: '5px 10px', cursor: 'pointer', fontSize: 16,
    background: active ? '#fff' : 'transparent',
    color: active ? '#0ea5e9' : '#5b7a99',
    border: 'none', transition: 'all 0.15s',
  }),
}

export default function Topbar({ activeNav, layout, onLayoutChange, onUpload, onNew, onToast }) {
  return (
    <div style={s.bar}>
      <div style={s.bread}>
        <i className="ti ti-home" style={{ fontSize: 15 }} />
        <span style={{ color: '#c8dcea' }}>/</span>
        <span>My Files</span>
        <span style={{ color: '#c8dcea' }}>/</span>
        <span style={{ color: '#0c1a2e', fontWeight: 500 }}>{NAV_LABELS[activeNav] || activeNav}</span>
      </div>
      <div style={s.search}>
        <i className="ti ti-search" style={{ fontSize: 15 }} />
        Search files...
      </div>
      <div style={s.actions}>
        <span style={s.syncBadge}><span style={s.dot} /> Synced</span>
        <button style={s.btn(false)} onClick={onUpload}>
          <i className="ti ti-upload" style={{ fontSize: 15 }} /> Upload
        </button>
        <button style={s.btn(true)} onClick={onNew}>
          <i className="ti ti-plus" style={{ fontSize: 15 }} /> New
        </button>
        <div style={s.viewToggle}>
          <button style={s.viewBtn(layout === 'grid')} onClick={() => onLayoutChange('grid')}>
            <i className="ti ti-layout-grid" />
          </button>
          <button style={s.viewBtn(layout === 'list')} onClick={() => onLayoutChange('list')}>
            <i className="ti ti-list" />
          </button>
        </div>
      </div>
    </div>
  )
}

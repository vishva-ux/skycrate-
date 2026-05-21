import React, { useState, useEffect, useCallback } from 'react'
import { supabase } from './supabase'
import AuthPage from './components/AuthPage'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import StatsRow from './components/StatsRow'
import RealFileList from './components/RealFileList'
import UploadModal from './components/UploadModal'
import NewFolderModal from './components/NewFolderModal'
import ActivityFeed from './components/ActivityFeed'
import Toast from './components/Toast'
import { useToast } from './useToast'

const s = {
  app: { display: 'flex', height: '100vh', overflow: 'hidden' },
  main: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  content: { flex: 1, overflowY: 'auto', padding: 24 },
  dropZone: (hover) => ({
    border: `2px dashed ${hover ? '#0ea5e9' : '#c8dcea'}`,
    borderRadius: 12, padding: 28, textAlign: 'center',
    color: hover ? '#0ea5e9' : '#5b7a99',
    background: hover ? '#e0f2fe' : '#f0f9ff',
    fontSize: 13, cursor: 'pointer', transition: 'all 0.2s', marginBottom: 28,
  }),
  sectionHeader: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14,
  },
  sectionTitle: { fontSize: 14, fontWeight: 600, color: '#0c1a2e' },
  folderGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: 12, marginBottom: 32,
  },
  folderCard: (selected) => ({
    background: selected ? '#e0f2fe' : '#fff',
    border: `1px solid ${selected ? '#0ea5e9' : '#c8dcea'}`,
    borderRadius: 12, padding: '16px 14px 14px',
    cursor: 'pointer', transition: 'all 0.15s',
    boxShadow: selected ? '0 0 0 3px #e0f2fe' : 'none',
  }),
  folderIcon: { fontSize: 32, marginBottom: 10, display: 'block' },
  folderName: {
    fontSize: 12.5, fontWeight: 500, color: '#0c1a2e',
    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: 4,
  },
  folderMeta: { fontSize: 11, color: '#5b7a99' },
  loadingApp: {
    height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: '#f0f9ff', fontFamily: "'DM Sans', sans-serif",
    flexDirection: 'column', gap: 16, color: '#5b7a99', fontSize: 14,
  },
  spinner: {
    width: 36, height: 36, border: '3px solid #e0f2fe',
    borderTop: '3px solid #0ea5e9', borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
}

export default function App() {
  const [session, setSession] = useState(undefined)
  const [activeNav, setActiveNav] = useState('files')
  const [layout, setLayout] = useState('list')
  const [dropHover, setDropHover] = useState(false)
  const [showUpload, setShowUpload] = useState(false)
  const [showNewFolder, setShowNewFolder] = useState(false)
  const [files, setFiles] = useState([])
  const [folders, setFolders] = useState([])
  const [filesLoading, setFilesLoading] = useState(true)
  const [selectedFolder, setSelectedFolder] = useState(null)
  const { toast, showToast } = useToast()

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  const loadFiles = useCallback(async () => {
    if (!session) return
    setFilesLoading(true)
    const { data, error } = await supabase
      .from('files')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })
    if (!error) setFiles(data || [])
    setFilesLoading(false)
  }, [session])

  const loadFolders = useCallback(async () => {
    if (!session) return
    const { data } = await supabase
      .from('folders')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })
    setFolders(data || [])
  }, [session])

  useEffect(() => {
    if (session) { loadFiles(); loadFolders() }
  }, [session, loadFiles, loadFolders])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    showToast('Signed out')
  }

  const handleNav = (id) => {
    setActiveNav(id)
    const labels = { files: 'All Files', recent: 'Recent', shared: 'Shared', starred: 'Starred', trash: 'Trash' }
    showToast('📂 ' + labels[id])
  }

  if (session === undefined) return (
    <div style={s.loadingApp}>
      <style>{'@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }'}</style>
      <div style={{ fontSize: 32 }}>☁️</div>
      <div style={s.spinner} />
      <div>Loading SkyCrate...</div>
    </div>
  )

  if (!session) return <AuthPage />

  const user = session.user
  const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'You'
  const userInitials = userName.slice(0, 2).toUpperCase()

  return (
    <div style={s.app}>
      <style>{'@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }'}</style>

      <Sidebar
        activeNav={activeNav}
        onNav={handleNav}
        onToast={showToast}
        userName={userName}
        userInitials={userInitials}
        onSignOut={handleSignOut}
        fileCount={files.length}
      />

      <div style={s.main}>
        <Topbar
          activeNav={activeNav}
          layout={layout}
          onLayoutChange={setLayout}
          onUpload={() => setShowUpload(true)}
          onNew={() => setShowNewFolder(true)}
          onToast={showToast}
        />

        <div style={s.content}>
          <StatsRow files={files} />

          <div
            style={s.dropZone(dropHover)}
            onMouseEnter={() => setDropHover(true)}
            onMouseLeave={() => setDropHover(false)}
            onClick={() => setShowUpload(true)}
          >
            <i className="ti ti-cloud-upload" style={{ fontSize: 28, display: 'block', marginBottom: 8 }} />
            Drop files here to upload, or click to browse
          </div>

          {folders.length > 0 && (
            <>
              <div style={s.sectionHeader}>
                <div style={s.sectionTitle}>Folders ({folders.length})</div>
              </div>
              <div style={s.folderGrid}>
                {folders.map(f => (
                  <div
                    key={f.id}
                    style={s.folderCard(selectedFolder === f.id)}
                    onClick={() => setSelectedFolder(selectedFolder === f.id ? null : f.id)}
                  >
                    <span style={s.folderIcon}>📁</span>
                    <div style={s.folderName}>{f.name}</div>
                    <div style={s.folderMeta}>
                      {new Date(f.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div style={s.sectionHeader}>
            <div style={s.sectionTitle}>
              {files.length > 0 ? 'Your files (' + files.length + ')' : 'Your files'}
            </div>
          </div>

          <RealFileList
            files={files}
            loading={filesLoading}
            onDelete={loadFiles}
            onToast={showToast}
          />

          <div style={{ ...s.sectionHeader, marginTop: 16 }}>
            <div style={s.sectionTitle}>Recent activity</div>
          </div>
          <ActivityFeed files={files} />
        </div>
      </div>

      {showUpload && (
        <UploadModal
          onClose={() => setShowUpload(false)}
          onUploaded={() => { loadFiles(); showToast('Files uploaded successfully!') }}
          userId={user.id}
        />
      )}

      {showNewFolder && (
        <NewFolderModal
          onClose={() => setShowNewFolder(false)}
          onCreated={(name) => { loadFolders(); showToast('Folder "' + name + '" created!') }}
          userId={user.id}
        />
      )}

      <Toast msg={toast.msg} visible={toast.visible} />
    </div>
  )
}

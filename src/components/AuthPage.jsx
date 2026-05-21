import React, { useState } from 'react'
import { supabase } from '../supabase'

const s = {
  page: {
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    justifyContent: 'center', background: '#f0f9ff', fontFamily: "'DM Sans', sans-serif",
  },
  card: {
    background: '#fff', borderRadius: 18, padding: '40px 36px',
    boxShadow: '0 8px 40px rgba(14,165,233,0.10)',
    width: '100%', maxWidth: 400,
    border: '1px solid #c8dcea',
  },
  logo: {
    display: 'flex', alignItems: 'center', gap: 10,
    marginBottom: 28, justifyContent: 'center',
  },
  logoIcon: {
    width: 38, height: 38, background: '#0ea5e9', borderRadius: 10,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
  },
  logoText: {
    fontFamily: "'Space Mono', monospace", fontSize: 22,
    fontWeight: 700, color: '#0c1a2e',
  },
  title: { fontSize: 20, fontWeight: 600, color: '#0c1a2e', marginBottom: 6, textAlign: 'center' },
  sub: { fontSize: 13.5, color: '#5b7a99', marginBottom: 28, textAlign: 'center' },
  label: { fontSize: 12.5, fontWeight: 500, color: '#0c1a2e', marginBottom: 6, display: 'block' },
  input: {
    width: '100%', padding: '10px 14px', borderRadius: 9,
    border: '1.5px solid #c8dcea', fontSize: 14,
    fontFamily: "'DM Sans', sans-serif", color: '#0c1a2e',
    outline: 'none', marginBottom: 16, boxSizing: 'border-box',
    transition: 'border-color 0.15s',
  },
  btn: {
    width: '100%', padding: '11px', borderRadius: 9,
    background: '#0ea5e9', color: '#fff', border: 'none',
    fontSize: 14.5, fontWeight: 600, cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif", marginTop: 4,
    transition: 'background 0.15s',
  },
  toggle: {
    textAlign: 'center', marginTop: 20, fontSize: 13.5, color: '#5b7a99',
  },
  toggleLink: { color: '#0ea5e9', cursor: 'pointer', fontWeight: 500 },
  error: {
    background: '#fef2f2', border: '1px solid #fca5a5',
    borderRadius: 8, padding: '10px 14px', fontSize: 13,
    color: '#dc2626', marginBottom: 16,
  },
  success: {
    background: '#f0fdf4', border: '1px solid #86efac',
    borderRadius: 8, padding: '10px 14px', fontSize: 13,
    color: '#16a34a', marginBottom: 16,
  },
  divider: {
    display: 'flex', alignItems: 'center', gap: 12,
    margin: '20px 0', color: '#5b7a99', fontSize: 12,
  },
  dividerLine: { flex: 1, height: 1, background: '#c8dcea' },
}

export default function AuthPage() {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async () => {
    setError(''); setSuccess(''); setLoading(true)
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { data: { full_name: name } }
        })
        if (error) throw error
        setSuccess('Account created! Check your email to confirm, then log in.')
        setMode('login')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      }
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => { if (e.key === 'Enter') handleSubmit() }

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.logo}>
          <div style={s.logoIcon}>☁</div>
          <span style={s.logoText}>SkyCrate</span>
        </div>

        <div style={s.title}>{mode === 'login' ? 'Welcome back' : 'Create your account'}</div>
        <div style={s.sub}>
          {mode === 'login' ? 'Sign in to access your files' : 'Free forever. No credit card needed.'}
        </div>

        {error && <div style={s.error}>⚠️ {error}</div>}
        {success && <div style={s.success}>✅ {success}</div>}

        {mode === 'signup' && (
          <>
            <label style={s.label}>Full name</label>
            <input
              style={s.input}
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={handleKey}
            />
          </>
        )}

        <label style={s.label}>Email address</label>
        <input
          style={s.input}
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyDown={handleKey}
        />

        <label style={s.label}>Password</label>
        <input
          style={s.input}
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={handleKey}
        />

        <button
          style={{ ...s.btn, opacity: loading ? 0.7 : 1 }}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? '⏳ Please wait...' : mode === 'login' ? '→ Sign in' : '→ Create account'}
        </button>

        <div style={s.toggle}>
          {mode === 'login' ? (
            <>Don't have an account? <span style={s.toggleLink} onClick={() => { setMode('signup'); setError(''); setSuccess('') }}>Sign up free</span></>
          ) : (
            <>Already have an account? <span style={s.toggleLink} onClick={() => { setMode('login'); setError(''); setSuccess('') }}>Sign in</span></>
          )}
        </div>
      </div>
    </div>
  )
}

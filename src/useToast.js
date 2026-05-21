import { useState, useCallback, useRef } from 'react'

export function useToast() {
  const [toast, setToast] = useState({ visible: false, msg: '' })
  const timer = useRef(null)

  const showToast = useCallback((msg) => {
    clearTimeout(timer.current)
    setToast({ visible: true, msg })
    timer.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2800)
  }, [])

  return { toast, showToast }
}

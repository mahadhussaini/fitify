import { useEffect, useState } from 'react'

export function useAuthSync() {
  const [authTrigger, setAuthTrigger] = useState(0)

  useEffect(() => {
    const handleAuthChange = () => {
      setAuthTrigger(prev => prev + 1)
    }

    window.addEventListener('auth-change', handleAuthChange)

    return () => {
      window.removeEventListener('auth-change', handleAuthChange)
    }
  }, [])

  const forceAuthCheck = () => {
    window.dispatchEvent(new CustomEvent('auth-change'))
  }

  return { authTrigger, forceAuthCheck }
}

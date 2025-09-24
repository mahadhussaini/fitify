'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { User } from '@/types'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => Promise<void>
  updateUser: (data: Partial<User>) => Promise<void>
  refreshAuth: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    checkAuth()

    // Listen for localStorage changes (for cross-tab sync)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'token' || e.key === 'user') {
        checkAuth()
      }
    }

    window.addEventListener('storage', handleStorageChange)

    // Also listen for custom events from same tab
    const handleAuthChange = () => {
      checkAuth()
    }

    window.addEventListener('auth-change', handleAuthChange)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('auth-change', handleAuthChange)
    }
  }, [])

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setLoading(false)
        return
      }

      // For demo purposes, we'll simulate authentication
      // In a real app, you'd validate the token with your backend
      const userData = localStorage.getItem('user')
      if (userData) {
        setUser(JSON.parse(userData))
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    } finally {
      setLoading(false)
    }
  }

  // Add a method to refresh auth state
  const refreshAuth = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setUser(null)
        setLoading(false)
        return
      }

      const userData = localStorage.getItem('user')
      if (userData) {
        setUser(JSON.parse(userData))
      } else {
        setUser(null)
      }
    } catch (error) {
      console.error('Auth refresh failed:', error)
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    try {
      setLoading(true)

      // For demo purposes - simulate login
      // In a real app, you'd make an API call here
      const demoUser: User = {
        id: '1',
        email,
        name: email.split('@')[0],
        createdAt: new Date().toISOString(),
        preferences: {
          theme: 'system',
          units: 'metric',
          notifications: true,
          workoutReminders: true,
          fitnessLevel: 'intermediate',
          goals: ['lose-weight', 'build-muscle']
        },
        stats: {
          totalWorkouts: 15,
          currentStreak: 5,
          longestStreak: 12,
          totalTimeSpent: 750,
          achievementsUnlocked: 8,
          level: 3,
          experience: 250
        }
      }

      localStorage.setItem('token', 'demo-token')
      localStorage.setItem('user', JSON.stringify(demoUser))

      // Force state update
      setUser(demoUser)

      // Trigger custom event to notify other components
      window.dispatchEvent(new CustomEvent('auth-change'))

      // Small delay to ensure state is set
      await new Promise(resolve => setTimeout(resolve, 50))
    } catch (error) {
      throw new Error('Login failed')
    } finally {
      setLoading(false)
    }
  }

  const register = async (email: string, password: string, name: string) => {
    try {
      setLoading(true)

      // For demo purposes - simulate registration
      const demoUser: User = {
        id: '1',
        email,
        name,
        createdAt: new Date().toISOString(),
        preferences: {
          theme: 'system',
          units: 'metric',
          notifications: true,
          workoutReminders: true,
          fitnessLevel: 'beginner',
          goals: []
        },
        stats: {
          totalWorkouts: 0,
          currentStreak: 0,
          longestStreak: 0,
          totalTimeSpent: 0,
          achievementsUnlocked: 0,
          level: 1,
          experience: 0
        }
      }

      localStorage.setItem('token', 'demo-token')
      localStorage.setItem('user', JSON.stringify(demoUser))

      // Force state update
      setUser(demoUser)

      // Trigger custom event to notify other components
      window.dispatchEvent(new CustomEvent('auth-change'))

      // Small delay to ensure state is set
      await new Promise(resolve => setTimeout(resolve, 50))
    } catch (error) {
      throw new Error('Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  const updateUser = async (data: Partial<User>) => {
    if (!user) return
    
    const updatedUser = { ...user, ...data }
    localStorage.setItem('user', JSON.stringify(updatedUser))
    setUser(updatedUser)
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      updateUser,
      refreshAuth
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

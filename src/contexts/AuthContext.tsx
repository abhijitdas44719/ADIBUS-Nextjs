'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  id: string
  name: string
  email: string
  role: 'user' | 'admin' | 'operator'
}

interface AuthContextType {
  user: User | null
  admin: User | null
  operator: User | null
  login: (user: User, role: 'user' | 'admin' | 'operator') => void
  logout: (role: 'user' | 'admin' | 'operator') => void
  isAuthenticated: (role: 'user' | 'admin' | 'operator') => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [admin, setAdmin] = useState<User | null>(null)
  const [operator, setOperator] = useState<User | null>(null)

  useEffect(() => {
    // Load authentication state from localStorage on mount
    const savedUser = localStorage.getItem('user')
    const savedAdmin = localStorage.getItem('admin')
    const savedOperator = localStorage.getItem('operator')

    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    if (savedAdmin) {
      setAdmin(JSON.parse(savedAdmin))
    }
    if (savedOperator) {
      setOperator(JSON.parse(savedOperator))
    }
  }, [])

  const login = (userData: User, role: 'user' | 'admin' | 'operator') => {
    switch (role) {
      case 'user':
        setUser(userData)
        localStorage.setItem('user', JSON.stringify(userData))
        break
      case 'admin':
        setAdmin(userData)
        localStorage.setItem('admin', JSON.stringify(userData))
        break
      case 'operator':
        setOperator(userData)
        localStorage.setItem('operator', JSON.stringify(userData))
        break
    }
  }

  const logout = (role: 'user' | 'admin' | 'operator') => {
    switch (role) {
      case 'user':
        setUser(null)
        localStorage.removeItem('user')
        break
      case 'admin':
        setAdmin(null)
        localStorage.removeItem('admin')
        break
      case 'operator':
        setOperator(null)
        localStorage.removeItem('operator')
        break
    }
  }

  const isAuthenticated = (role: 'user' | 'admin' | 'operator') => {
    switch (role) {
      case 'user':
        return user !== null
      case 'admin':
        return admin !== null
      case 'operator':
        return operator !== null
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      admin,
      operator,
      login,
      logout,
      isAuthenticated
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
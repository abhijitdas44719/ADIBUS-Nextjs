'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

interface ProtectedRouteProps {
  children: React.ReactNode
  role: 'admin' | 'operator'
  redirectTo?: string
}

export function ProtectedRoute({ children, role, redirectTo }: ProtectedRouteProps) {
  const router = useRouter()
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    if (!isAuthenticated(role)) {
      const defaultRedirect = role === 'admin' ? '/auth/admin-signin' : '/operator/signin'
      router.push(redirectTo || defaultRedirect)
    }
  }, [isAuthenticated, role, router, redirectTo])

  if (!isAuthenticated(role)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Redirecting to login...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
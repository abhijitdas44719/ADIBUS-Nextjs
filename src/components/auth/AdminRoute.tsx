'use client'

import { ProtectedRoute } from './ProtectedRoute'

interface AdminRouteProps {
  children: React.ReactNode
  redirectTo?: string
}

export function AdminRoute({ children, redirectTo }: AdminRouteProps) {
  return (
    <ProtectedRoute role="admin" redirectTo={redirectTo}>
      {children}
    </ProtectedRoute>
  )
}
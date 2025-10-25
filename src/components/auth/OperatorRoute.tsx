'use client'

import { ProtectedRoute } from './ProtectedRoute'

interface OperatorRouteProps {
  children: React.ReactNode
  redirectTo?: string
}

export function OperatorRoute({ children, redirectTo }: OperatorRouteProps) {
  return (
    <ProtectedRoute role="operator" redirectTo={redirectTo}>
      {children}
    </ProtectedRoute>
  )
}
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Menu, X, User, Shield, Bus, LogOut, ChevronDown
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export function AuthNavigation() {
  const { user, admin, operator, logout, isAuthenticated } = useAuth()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = (role: 'user' | 'admin' | 'operator') => {
    logout(role)
    router.push('/')
    setMobileMenuOpen(false)
  }

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Bus className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">ADIBUS</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/search" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
              Search Buses
            </Link>
            
            {isAuthenticated('user') && (
              <>
                <Link href="/bookings" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                  My Bookings
                </Link>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Welcome, {user?.name}</span>
                  <Button variant="outline" size="sm" onClick={() => handleLogout('user')}>
                    <LogOut className="w-4 h-4 mr-1" />
                    Logout
                  </Button>
                </div>
              </>
            )}

            {isAuthenticated('admin') && (
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                  <Shield className="w-3 h-3 mr-1" />
                  Admin
                </Badge>
                <Link href="/admin" className="text-blue-600 hover:text-blue-800 px-3 py-2 rounded-md text-sm font-medium">
                  Admin Dashboard
                </Link>
                <Button variant="outline" size="sm" onClick={() => handleLogout('admin')}>
                  <LogOut className="w-4 h-4 mr-1" />
                  Logout
                </Button>
              </div>
            )}

            {isAuthenticated('operator') && (
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  <Bus className="w-3 h-3 mr-1" />
                  Operator
                </Badge>
                <Link href="/operator" className="text-green-600 hover:text-green-800 px-3 py-2 rounded-md text-sm font-medium">
                  Operator Dashboard
                </Link>
                <Button variant="outline" size="sm" onClick={() => handleLogout('operator')}>
                  <LogOut className="w-4 h-4 mr-1" />
                  Logout
                </Button>
              </div>
            )}

            {!isAuthenticated('user') && !isAuthenticated('admin') && !isAuthenticated('operator') && (
              <div className="flex items-center space-x-2">
                <Link href="/auth/signin">
                  <Button variant="ghost" size="sm">
                    <User className="w-4 h-4 mr-1" />
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm">
                    Sign Up
                  </Button>
                </Link>
                <Link href="/auth/admin-signin">
                  <Button variant="outline" size="sm">
                    <Shield className="w-4 h-4 mr-1" />
                    Admin
                  </Button>
                </Link>
                <Link href="/operator/signin">
                  <Button variant="outline" size="sm">
                    <Bus className="w-4 h-4 mr-1" />
                    Operator
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/search" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                Search Buses
              </Link>
              
              {isAuthenticated('user') && (
                <>
                  <Link href="/bookings" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                    My Bookings
                  </Link>
                  <div className="px-3 py-2">
                    <span className="text-sm text-gray-600">Welcome, {user?.name}</span>
                    <Button variant="outline" size="sm" className="ml-2" onClick={() => handleLogout('user')}>
                      <LogOut className="w-4 h-4 mr-1" />
                      Logout
                    </Button>
                  </div>
                </>
              )}

              {isAuthenticated('admin') && (
                <div className="px-3 py-2">
                  <Badge variant="secondary" className="bg-purple-100 text-purple-800 mb-2">
                    <Shield className="w-3 h-3 mr-1" />
                    Admin
                  </Badge>
                  <Link href="/admin" className="block px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:text-blue-800 hover:bg-gray-50">
                    Admin Dashboard
                  </Link>
                  <Button variant="outline" size="sm" className="mt-2" onClick={() => handleLogout('admin')}>
                    <LogOut className="w-4 h-4 mr-1" />
                    Logout
                  </Button>
                </div>
              )}

              {isAuthenticated('operator') && (
                <div className="px-3 py-2">
                  <Badge variant="secondary" className="bg-green-100 text-green-800 mb-2">
                    <Bus className="w-3 h-3 mr-1" />
                    Operator
                  </Badge>
                  <Link href="/operator" className="block px-3 py-2 rounded-md text-base font-medium text-green-600 hover:text-green-800 hover:bg-gray-50">
                    Operator Dashboard
                  </Link>
                  <Button variant="outline" size="sm" className="mt-2" onClick={() => handleLogout('operator')}>
                    <LogOut className="w-4 h-4 mr-1" />
                    Logout
                  </Button>
                </div>
              )}

              {!isAuthenticated('user') && !isAuthenticated('admin') && !isAuthenticated('operator') && (
                <div className="space-y-2">
                  <Link href="/auth/signin" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                    <User className="w-4 h-4 inline mr-1" />
                    Sign In
                  </Link>
                  <Link href="/auth/signup" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                    Sign Up
                  </Link>
                  <Link href="/auth/admin-signin" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                    <Shield className="w-4 h-4 inline mr-1" />
                    Admin Login
                  </Link>
                  <Link href="/operator/signin" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                    <Bus className="w-4 h-4 inline mr-1" />
                    Operator Login
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
'use client'

import { useState, useEffect } from 'react'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts'
import { 
  Users, Bus, Calendar, DollarSign, TrendingUp, 
  Menu, X, Search, Filter, Download, Eye, Edit, Trash, LogOut
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { AdminRoute } from '@/components/auth/AdminRoute'
import { useAuth } from '@/contexts/AuthContext'

interface DashboardStats {
  totalBookings: number
  totalRevenue: number
  totalUsers: number
  totalOperators: number
  activeTrips: number
  todayBookings: number
}

interface RecentBooking {
  id: string
  pnr: string
  passengerName: string
  route: string
  date: string
  amount: number
  status: string
}

interface Operator {
  id: string
  name: string
  email: string
  status: string
  totalTrips: number
  rating: number
  kycStatus: string
}

interface User {
  id: string
  name: string
  email: string
  phone: string
  status: string
  totalBookings: number
  joinDate: string
}

interface Route {
  id: string
  fromCity: string
  toCity: string
  distance: number
  duration: number
  operatorName: string
  status: string
  price: number
}

export default function AdminDashboard() {
  const { admin, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [stats, setStats] = useState<DashboardStats>({
    totalBookings: 0,
    totalRevenue: 0,
    totalUsers: 0,
    totalOperators: 0,
    activeTrips: 0,
    todayBookings: 0
  })

  const [recentBookings, setRecentBookings] = useState<RecentBooking[]>([])
  const [operators, setOperators] = useState<Operator[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [routes, setRoutes] = useState<Route[]>([])

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    // Mock data for demonstration
    setStats({
      totalBookings: 1247,
      totalRevenue: 2847500,
      totalUsers: 3421,
      totalOperators: 12,
      activeTrips: 48,
      todayBookings: 23
    })

    setRecentBookings([
      { id: '1', pnr: 'ADIBUS123456', passengerName: 'John Doe', route: 'Mumbai to Pune', date: '2024-01-15', amount: 599, status: 'Confirmed' },
      { id: '2', pnr: 'ADIBUS123457', passengerName: 'Jane Smith', route: 'Delhi to Jaipur', date: '2024-01-15', amount: 799, status: 'Confirmed' },
      { id: '3', pnr: 'ADIBUS123458', passengerName: 'Mike Johnson', route: 'Bangalore to Chennai', date: '2024-01-14', amount: 899, status: 'Completed' },
      { id: '4', pnr: 'ADIBUS123459', passengerName: 'Sarah Wilson', route: 'Hyderabad to Bangalore', date: '2024-01-14', amount: 699, status: 'Cancelled' },
    ])

    setOperators([
      { id: '1', name: 'Express Travels', email: 'express@adibus.com', status: 'Active', totalTrips: 145, rating: 4.5, kycStatus: 'Verified' },
      { id: '2', name: 'CityLink Bus', email: 'citylink@adibus.com', status: 'Active', totalTrips: 98, rating: 4.3, kycStatus: 'Verified' },
      { id: '3', name: 'Royal Cruiser', email: 'royal@adibus.com', status: 'Pending', totalTrips: 67, rating: 4.7, kycStatus: 'Pending' },
    ])

    setUsers([
      { id: '1', name: 'John Doe', email: 'john@example.com', phone: '+91 9876543210', status: 'Active', totalBookings: 12, joinDate: '2024-01-10' },
      { id: '2', name: 'Jane Smith', email: 'jane@example.com', phone: '+91 9876543211', status: 'Active', totalBookings: 8, joinDate: '2024-01-12' },
      { id: '3', name: 'Mike Johnson', email: 'mike@example.com', phone: '+91 9876543212', status: 'Inactive', totalBookings: 5, joinDate: '2024-01-08' },
      { id: '4', name: 'Sarah Wilson', email: 'sarah@example.com', phone: '+91 9876543213', status: 'Active', totalBookings: 15, joinDate: '2024-01-05' },
    ])

    setRoutes([
      { id: '1', fromCity: 'Mumbai', toCity: 'Pune', distance: 150, duration: 180, operatorName: 'Express Travels', status: 'Active', price: 599 },
      { id: '2', fromCity: 'Delhi', toCity: 'Jaipur', distance: 280, duration: 300, operatorName: 'CityLink Bus', status: 'Active', price: 799 },
      { id: '3', fromCity: 'Bangalore', toCity: 'Chennai', distance: 350, duration: 420, operatorName: 'Royal Cruiser', status: 'Inactive', price: 899 },
      { id: '4', fromCity: 'Hyderabad', toCity: 'Bangalore', distance: 570, duration: 600, operatorName: 'Express Travels', status: 'Active', price: 1299 },
    ])
  }

  const bookingData = [
    { name: 'Mon', bookings: 45, revenue: 12000 },
    { name: 'Tue', bookings: 52, revenue: 14500 },
    { name: 'Wed', bookings: 38, revenue: 9800 },
    { name: 'Thu', bookings: 65, revenue: 18200 },
    { name: 'Fri', bookings: 48, revenue: 13400 },
    { name: 'Sat', bookings: 72, revenue: 21000 },
    { name: 'Sun', bookings: 58, revenue: 16800 },
  ]

  const routeData = [
    { name: 'Mumbai-Pune', value: 35, color: '#3b82f6' },
    { name: 'Delhi-Jaipur', value: 25, color: '#10b981' },
    { name: 'Bangalore-Chennai', value: 20, color: '#f59e0b' },
    { name: 'Hyderabad-Bangalore', value: 15, color: '#ef4444' },
    { name: 'Others', value: 5, color: '#8b5cf6' },
  ]

  const StatCard = ({ title, value, icon: Icon, change, changeType }: {
    title: string
    value: string | number
    icon: any
    change?: number
    changeType?: 'increase' | 'decrease'
  }) => (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
            {change && (
              <p className={`text-xs ${changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                {changeType === 'increase' ? '↑' : '↓'} {Math.abs(change)}%
              </p>
            )}
          </div>
          <div className="p-3 bg-blue-100 rounded-lg">
            <Icon className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const handleLogout = () => {
    logout('admin')
  }

  return (
    <AdminRoute>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b sticky top-0 z-10">
          <div className="px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="lg:hidden"
                >
                  <Menu className="w-5 h-5" />
                </Button>
                <h1 className="text-xl font-semibold">ADIBUS Admin</h1>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Input
                    placeholder="Search..."
                    className="w-64 hidden md:block"
                  />
                  <Search className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex items-center justify-between p-4 border-b lg:hidden">
            <h2 className="text-lg font-semibold">Menu</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          <nav className="p-4 space-y-2">
            <Button
              variant={activeTab === 'dashboard' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('dashboard')}
            >
              <BarChart className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
            <Button
              variant={activeTab === 'bookings' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('bookings')}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Bookings
            </Button>
            <Button
              variant={activeTab === 'operators' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('operators')}
            >
              <Bus className="w-4 h-4 mr-2" />
              Operators
            </Button>
            <Button
              variant={activeTab === 'users' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('users')}
            >
              <Users className="w-4 h-4 mr-2" />
              Users
            </Button>
            <Button
              variant={activeTab === 'routes' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('routes')}
            >
              <Bus className="w-4 h-4 mr-2" />
              Routes
            </Button>
            <Button
              variant={activeTab === 'analytics' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('analytics')}
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Analytics
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Dashboard Overview</h2>
                <p className="text-gray-600">Welcome back! Here's what's happening with your bus booking platform.</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                <StatCard title="Total Bookings" value={stats.totalBookings} icon={Calendar} change={12} changeType="increase" />
                <StatCard title="Revenue" value={`₹${(stats.totalRevenue / 100000).toFixed(1)}L`} icon={DollarSign} change={8} changeType="increase" />
                <StatCard title="Users" value={stats.totalUsers} icon={Users} change={15} changeType="increase" />
                <StatCard title="Operators" value={stats.totalOperators} icon={Bus} change={2} changeType="increase" />
                <StatCard title="Active Trips" value={stats.activeTrips} icon={Calendar} change={-5} changeType="decrease" />
                <StatCard title="Today Bookings" value={stats.todayBookings} icon={TrendingUp} change={20} changeType="increase" />
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Weekly Bookings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={bookingData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="bookings" stroke="#3b82f6" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Popular Routes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={routeData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {routeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Bookings */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>PNR</TableHead>
                          <TableHead>Passenger</TableHead>
                          <TableHead>Route</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentBookings.map((booking) => (
                          <TableRow key={booking.id}>
                            <TableCell className="font-medium">{booking.pnr}</TableCell>
                            <TableCell>{booking.passengerName}</TableCell>
                            <TableCell>{booking.route}</TableCell>
                            <TableCell>{booking.date}</TableCell>
                            <TableCell>₹{booking.amount}</TableCell>
                            <TableCell>
                              <Badge variant={booking.status === 'Confirmed' ? 'default' : booking.status === 'Completed' ? 'secondary' : 'destructive'}>
                                {booking.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button variant="ghost" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'operators' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Operators Management</h2>
                <Button>Add New Operator</Button>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Total Trips</TableHead>
                          <TableHead>Rating</TableHead>
                          <TableHead>KYC Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {operators.map((operator) => (
                          <TableRow key={operator.id}>
                            <TableCell className="font-medium">{operator.name}</TableCell>
                            <TableCell>{operator.email}</TableCell>
                            <TableCell>
                              <Badge variant={operator.status === 'Active' ? 'default' : 'secondary'}>
                                {operator.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{operator.totalTrips}</TableCell>
                            <TableCell>
                              <div className="flex items-center">
                                <span>{operator.rating}</span>
                                <span className="text-yellow-500 ml-1">★</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant={operator.kycStatus === 'Verified' ? 'default' : 'secondary'}>
                                {operator.kycStatus}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button variant="ghost" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Trash className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'routes' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Routes Management</h2>
                <div className="flex space-x-2">
                  <Input placeholder="Search routes..." className="w-64" />
                  <Select>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button>Add Route</Button>
                </div>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Route</TableHead>
                          <TableHead>Distance</TableHead>
                          <TableHead>Duration</TableHead>
                          <TableHead>Operator</TableHead>
                          <TableHead>Price</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {routes.map((route) => (
                          <TableRow key={route.id}>
                            <TableCell className="font-medium">
                              {route.fromCity} → {route.toCity}
                            </TableCell>
                            <TableCell>{route.distance} km</TableCell>
                            <TableCell>{Math.floor(route.duration / 60)}h {route.duration % 60}m</TableCell>
                            <TableCell>{route.operatorName}</TableCell>
                            <TableCell>₹{route.price}</TableCell>
                            <TableCell>
                              <Badge variant={route.status === 'Active' ? 'default' : 'secondary'}>
                                {route.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button variant="ghost" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Trash className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Bookings Management</h2>
                <div className="flex space-x-2">
                  <Input placeholder="Search bookings..." className="w-64" />
                  <Select>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">Export</Button>
                </div>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>PNR</TableHead>
                          <TableHead>Passenger</TableHead>
                          <TableHead>Route</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentBookings.map((booking) => (
                          <TableRow key={booking.id}>
                            <TableCell className="font-medium">{booking.pnr}</TableCell>
                            <TableCell>{booking.passengerName}</TableCell>
                            <TableCell>{booking.route}</TableCell>
                            <TableCell>{booking.date}</TableCell>
                            <TableCell>₹{booking.amount}</TableCell>
                            <TableCell>
                              <Badge variant={booking.status === 'Confirmed' ? 'default' : booking.status === 'Completed' ? 'secondary' : 'destructive'}>
                                {booking.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button variant="ghost" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Users Management</h2>
                <div className="flex space-x-2">
                  <Input placeholder="Search users..." className="w-64" />
                  <Button variant="outline">Filter</Button>
                  <Button>Add User</Button>
                </div>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Total Bookings</TableHead>
                          <TableHead>Join Date</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {users.map((user) => (
                          <TableRow key={user.id}>
                            <TableCell className="font-medium">{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.phone}</TableCell>
                            <TableCell>
                              <Badge variant={user.status === 'Active' ? 'default' : 'secondary'}>
                                {user.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{user.totalBookings}</TableCell>
                            <TableCell>{user.joinDate}</TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button variant="ghost" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Trash className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Analytics & Reports</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center py-12">
                    <TrendingUp className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-semibold mb-2">Analytics Dashboard</h3>
                    <p className="text-gray-600">Advanced analytics features coming soon.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
    </AdminRoute>
  )
}
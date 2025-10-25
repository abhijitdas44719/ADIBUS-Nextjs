'use client'

import { useState, useEffect } from 'react'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts'
import { 
  Bus, Users, Calendar, DollarSign, TrendingUp, Settings, 
  Menu, X, Search, Filter, Download, Eye, Edit, Trash, Plus, UserPlus, Wallet, LogOut
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { OperatorRoute } from '@/components/auth/OperatorRoute'
import { useAuth } from '@/contexts/AuthContext'

interface OperatorStats {
  totalBuses: number
  totalRoutes: number
  totalBookings: number
  totalRevenue: number
  activeTrips: number
  totalStaff: number
}

interface OperatorBus {
  id: string
  busNumber: string
  type: string
  totalSeats: number
  status: string
  nextTrip: string
}

interface OperatorRoute {
  id: string
  fromCity: string
  toCity: string
  distance: number
  duration: number
  price: number
  status: string
  tripsToday: number
}

interface OperatorStaff {
  id: string
  name: string
  role: string
  phone: string
  salary: number
  status: string
  joinDate: string
}

interface OperatorBooking {
  id: string
  pnr: string
  passengerName: string
  route: string
  date: string
  amount: number
  status: string
}

export default function OperatorDashboard() {
  const { operator, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [stats, setStats] = useState<OperatorStats>({
    totalBuses: 0,
    totalRoutes: 0,
    totalBookings: 0,
    totalRevenue: 0,
    activeTrips: 0,
    totalStaff: 0
  })

  const [buses, setBuses] = useState<OperatorBus[]>([])
  const [routes, setRoutes] = useState<OperatorRoute[]>([])
  const [staff, setStaff] = useState<OperatorStaff[]>([])
  const [bookings, setBookings] = useState<OperatorBooking[]>([])

  useEffect(() => {
    fetchOperatorData()
  }, [])

  const fetchOperatorData = async () => {
    // Mock data for demonstration
    setStats({
      totalBuses: 8,
      totalRoutes: 12,
      totalBookings: 342,
      totalRevenue: 1245000,
      activeTrips: 6,
      totalStaff: 24
    })

    setBuses([
      { id: '1', busNumber: 'MH-12-AB-1234', type: 'Volvo AC', totalSeats: 45, status: 'Active', nextTrip: 'Mumbai → Pune, 2:00 PM' },
      { id: '2', busNumber: 'MH-12-AB-1235', type: 'Sleeper', totalSeats: 32, status: 'Active', nextTrip: 'Pune → Mumbai, 4:00 PM' },
      { id: '3', busNumber: 'MH-12-AB-1236', type: 'Semi-Sleeper', totalSeats: 40, status: 'Maintenance', nextTrip: '-' },
      { id: '4', busNumber: 'MH-12-AB-1237', type: 'Deluxe AC', totalSeats: 36, status: 'Active', nextTrip: 'Mumbai → Nashik, 6:00 PM' },
    ])

    setRoutes([
      { id: '1', fromCity: 'Mumbai', toCity: 'Pune', distance: 150, duration: 180, price: 599, status: 'Active', tripsToday: 8 },
      { id: '2', fromCity: 'Pune', toCity: 'Mumbai', distance: 150, duration: 180, price: 599, status: 'Active', tripsToday: 8 },
      { id: '3', fromCity: 'Mumbai', toCity: 'Nashik', distance: 185, duration: 240, price: 799, status: 'Active', tripsToday: 4 },
      { id: '4', fromCity: 'Nashik', toCity: 'Mumbai', distance: 185, duration: 240, price: 799, status: 'Active', tripsToday: 4 },
    ])

    setStaff([
      { id: '1', name: 'Ramesh Kumar', role: 'Driver', phone: '+91 9876543210', salary: 25000, status: 'Active', joinDate: '2023-01-15' },
      { id: '2', name: 'Suresh Sharma', role: 'Conductor', phone: '+91 9876543211', salary: 18000, status: 'Active', joinDate: '2023-02-20' },
      { id: '3', name: 'Vijay Singh', role: 'Driver', phone: '+91 9876543212', salary: 25000, status: 'Leave', joinDate: '2023-03-10' },
      { id: '4', name: 'Amit Patel', role: 'Mechanic', phone: '+91 9876543213', salary: 20000, status: 'Active', joinDate: '2023-04-05' },
    ])

    setBookings([
      { id: '1', pnr: 'EXP123456', passengerName: 'John Doe', route: 'Mumbai to Pune', date: '2024-01-15', amount: 599, status: 'Confirmed' },
      { id: '2', pnr: 'EXP123457', passengerName: 'Jane Smith', route: 'Pune to Mumbai', date: '2024-01-15', amount: 599, status: 'Confirmed' },
      { id: '3', pnr: 'EXP123458', passengerName: 'Mike Johnson', route: 'Mumbai to Nashik', date: '2024-01-14', amount: 799, status: 'Completed' },
      { id: '4', pnr: 'EXP123459', passengerName: 'Sarah Wilson', route: 'Nashik to Mumbai', date: '2024-01-14', amount: 799, status: 'Cancelled' },
    ])
  }

  const bookingData = [
    { name: 'Mon', bookings: 45, revenue: 28000 },
    { name: 'Tue', bookings: 52, revenue: 32000 },
    { name: 'Wed', bookings: 38, revenue: 24000 },
    { name: 'Thu', bookings: 65, revenue: 41000 },
    { name: 'Fri', bookings: 48, revenue: 31000 },
    { name: 'Sat', bookings: 72, revenue: 45000 },
    { name: 'Sun', bookings: 58, revenue: 37000 },
  ]

  const routeData = [
    { name: 'Mumbai-Pune', value: 45, color: '#10b981' },
    { name: 'Pune-Mumbai', value: 35, color: '#3b82f6' },
    { name: 'Mumbai-Nashik', value: 15, color: '#f59e0b' },
    { name: 'Nashik-Mumbai', value: 5, color: '#ef4444' },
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
          <div className="p-3 bg-green-100 rounded-lg">
            <Icon className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const handleLogout = () => {
    logout('operator')
  }

  return (
    <OperatorRoute>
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
                <h1 className="text-xl font-semibold">Express Travels - Operator Portal</h1>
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
              variant={activeTab === 'buses' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('buses')}
            >
              <Bus className="w-4 h-4 mr-2" />
              My Buses
            </Button>
            <Button
              variant={activeTab === 'routes' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('routes')}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Routes & Fares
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
              variant={activeTab === 'staff' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('staff')}
            >
              <Users className="w-4 h-4 mr-2" />
              Staff Management
            </Button>
            <Button
              variant={activeTab === 'salary' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('salary')}
            >
              <Wallet className="w-4 h-4 mr-2" />
              Salary & Payments
            </Button>
            <Button
              variant={activeTab === 'settings' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('settings')}
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Operator Dashboard</h2>
                <p className="text-gray-600">Welcome back! Here's your business overview.</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                <StatCard title="Total Buses" value={stats.totalBuses} icon={Bus} change={0} changeType="increase" />
                <StatCard title="Routes" value={stats.totalRoutes} icon={Calendar} change={8} changeType="increase" />
                <StatCard title="Bookings" value={stats.totalBookings} icon={Users} change={15} changeType="increase" />
                <StatCard title="Revenue" value={`₹${(stats.totalRevenue / 100000).toFixed(1)}L`} icon={DollarSign} change={12} changeType="increase" />
                <StatCard title="Active Trips" value={stats.activeTrips} icon={Calendar} change={-5} changeType="decrease" />
                <StatCard title="Staff" value={stats.totalStaff} icon={Users} change={2} changeType="increase" />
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
                        <Line type="monotone" dataKey="bookings" stroke="#10b981" strokeWidth={2} />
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
                        {bookings.map((booking) => (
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

          {activeTab === 'buses' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">My Buses</h2>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Bus
                </Button>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Bus Number</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Total Seats</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Next Trip</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {buses.map((bus) => (
                          <TableRow key={bus.id}>
                            <TableCell className="font-medium">{bus.busNumber}</TableCell>
                            <TableCell>{bus.type}</TableCell>
                            <TableCell>{bus.totalSeats}</TableCell>
                            <TableCell>
                              <Badge variant={bus.status === 'Active' ? 'default' : 'secondary'}>
                                {bus.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{bus.nextTrip}</TableCell>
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

          {activeTab === 'routes' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Routes & Fares</h2>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Route
                </Button>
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
                          <TableHead>Fare</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Trips Today</TableHead>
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
                            <TableCell>₹{route.price}</TableCell>
                            <TableCell>
                              <Badge variant={route.status === 'Active' ? 'default' : 'secondary'}>
                                {route.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{route.tripsToday}</TableCell>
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

          {activeTab === 'staff' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Staff Management</h2>
                <Button>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Staff Member
                </Button>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Salary</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Join Date</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {staff.map((member) => (
                          <TableRow key={member.id}>
                            <TableCell className="font-medium">{member.name}</TableCell>
                            <TableCell>{member.role}</TableCell>
                            <TableCell>{member.phone}</TableCell>
                            <TableCell>₹{member.salary.toLocaleString()}</TableCell>
                            <TableCell>
                              <Badge variant={member.status === 'Active' ? 'default' : 'secondary'}>
                                {member.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{member.joinDate}</TableCell>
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

          {activeTab === 'salary' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Salary & Payments</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center py-12">
                    <Wallet className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-semibold mb-2">Salary Management</h3>
                    <p className="text-gray-600">Process salaries and manage payments coming soon.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Settings</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center py-12">
                    <Settings className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-semibold mb-2">Operator Settings</h3>
                    <p className="text-gray-600">Manage your operator profile and preferences coming soon.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
    </OperatorRoute>
  )
}
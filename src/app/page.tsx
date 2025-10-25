'use client'

import { useState } from 'react'
import { Search, Calendar, MapPin, Users, Star, Clock, Shield, Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AuthNavigation } from '@/components/navigation/AuthNavigation'

export default function Home() {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSearch = () => {
    if (!searchData.from || !searchData.to || !searchData.date) {
      alert('Please fill in all search fields')
      return
    }
    
    const params = new URLSearchParams({
      from: searchData.from,
      to: searchData.to,
      date: searchData.date,
      passengers: searchData.passengers.toString()
    })
    
    window.location.href = `/search?${params.toString()}`
  }

  const featuredRoutes = [
    { from: 'Mumbai', to: 'Pune', price: 299, operators: 12, rating: 4.5 },
    { from: 'Delhi', to: 'Jaipur', price: 399, operators: 8, rating: 4.3 },
    { from: 'Bangalore', to: 'Chennai', price: 499, operators: 15, rating: 4.6 },
    { from: 'Hyderabad', to: 'Bangalore', price: 599, operators: 10, rating: 4.4 }
  ]

  const popularOperators = [
    { name: 'Express Travels', rating: 4.5, trips: 1200, type: 'Premium' },
    { name: 'CityLink Bus', rating: 4.3, trips: 980, type: 'Standard' },
    { name: 'Royal Cruiser', rating: 4.7, trips: 850, type: 'Luxury' },
    { name: 'FastTrack', rating: 4.4, trips: 1100, type: 'Deluxe' }
  ]

  const quickRoutes = [
    { from: 'Mumbai', to: 'Pune' },
    { from: 'Delhi', to: 'Jaipur' },
    { from: 'Bangalore', to: 'Chennai' },
    { from: 'Hyderabad', to: 'Bangalore' },
    { from: 'Kolkata', to: 'Bhubaneswar' },
    { from: 'Chennai', to: 'Bangalore' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <AuthNavigation />

      {/* Hero Section with Search */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
            Your Journey, Simplified
          </h1>
          <p className="text-lg md:text-xl text-gray-600 px-4">
            Book bus tickets across India with ease and comfort
          </p>
        </div>

        {/* Search Card */}
        <Card className="max-w-4xl mx-auto shadow-xl">
          <CardContent className="p-4 md:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-end">
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  From
                </label>
                <div className="relative">
                  <Input
                    placeholder="Departure city"
                    value={searchData.from}
                    onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                    className="pr-8"
                  />
                  {searchData.from && (
                    <button
                      onClick={() => setSearchData({...searchData, from: ''})}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  To
                </label>
                <div className="relative">
                  <Input
                    placeholder="Arrival city"
                    value={searchData.to}
                    onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                    className="pr-8"
                  />
                  {searchData.to && (
                    <button
                      onClick={() => setSearchData({...searchData, to: ''})}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Date
                </label>
                <Input
                  type="date"
                  value={searchData.date}
                  onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Users className="w-4 h-4 inline mr-1" />
                  Passengers
                </label>
                <Select
                  value={searchData.passengers.toString()}
                  onValueChange={(value) => setSearchData({...searchData, passengers: parseInt(value)})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Passenger</SelectItem>
                    <SelectItem value="2">2 Passengers</SelectItem>
                    <SelectItem value="3">3 Passengers</SelectItem>
                    <SelectItem value="4">4 Passengers</SelectItem>
                    <SelectItem value="5">5 Passengers</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="lg:col-span-5">
                <Button 
                  onClick={handleSearch}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-medium transition-colors"
                  size="lg"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Search Buses
                </Button>
              </div>
            </div>

            {/* Quick Routes */}
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-gray-600 mb-2">Popular Routes:</p>
              <div className="flex flex-wrap gap-2">
                {quickRoutes.map((route, index) => (
                  <button
                    key={index}
                    onClick={() => setSearchData({...searchData, from: route.from, to: route.to})}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition-colors"
                  >
                    {route.from} → {route.to}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-4 md:p-6">
              <Shield className="w-10 h-10 md:w-12 md:h-12 text-blue-600 mx-auto mb-3 md:mb-4" />
              <h3 className="font-semibold mb-2 text-sm md:text-base">Secure Booking</h3>
              <p className="text-xs md:text-sm text-gray-600">100% secure payment gateway</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-4 md:p-6">
              <Clock className="w-10 h-10 md:w-12 md:h-12 text-blue-600 mx-auto mb-3 md:mb-4" />
              <h3 className="font-semibold mb-2 text-sm md:text-base">24/7 Support</h3>
              <p className="text-xs md:text-sm text-gray-600">Round the clock customer service</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-4 md:p-6">
              <Star className="w-10 h-10 md:w-12 md:h-12 text-blue-600 mx-auto mb-3 md:mb-4" />
              <h3 className="font-semibold mb-2 text-sm md:text-base">Top Operators</h3>
              <p className="text-xs md:text-sm text-gray-600">Verified bus operators only</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-4 md:p-6">
              <Users className="w-10 h-10 md:w-12 md:h-12 text-blue-600 mx-auto mb-3 md:mb-4" />
              <h3 className="font-semibold mb-2 text-sm md:text-base">Easy Cancellation</h3>
              <p className="text-xs md:text-sm text-gray-600">Hassle-free refund process</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-8">Popular Routes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredRoutes.map((route, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardContent className="p-4 md:p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-base md:text-lg">{route.from}</h3>
                    <p className="text-gray-600 text-sm">to {route.to}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl md:text-2xl font-bold text-blue-600">₹{route.price}</p>
                    <p className="text-xs md:text-sm text-gray-500">from</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm">{route.rating}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">{route.operators} operators</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Popular Operators */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-8">Popular Operators</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {popularOperators.map((operator, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow group">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-600 font-bold">{operator.name.charAt(0)}</span>
                  </div>
                  <Badge variant={operator.type === 'Luxury' ? 'default' : 'secondary'} className="text-xs">
                    {operator.type}
                  </Badge>
                </div>
                <h3 className="font-semibold text-base md:text-lg mb-2">{operator.name}</h3>
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm">{operator.rating}</span>
                  </div>
                  <span className="text-xs md:text-sm text-gray-500">{operator.trips} trips</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Mobile App CTA */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <CardContent className="p-6 md:p-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Book on the Go!</h2>
            <p className="text-base md:text-lg mb-6 opacity-90">
              Download our mobile app for exclusive deals and seamless booking experience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
                    <span className="text-white text-xs">📱</span>
                  </div>
                  <span>Download App</span>
                </div>
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Learn More
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">A</span>
                </div>
                <span className="text-lg md:text-xl font-bold">ADIBUS</span>
              </div>
              <p className="text-gray-400 text-sm">Your trusted partner for bus travel across India.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Bus Tickets</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cancel Tickets</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Refund Status</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Partner With Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>support@adibus.com</li>
                <li>1800-123-4567</li>
                <li>24/7 Customer Support</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 md:mt-8 pt-6 md:pt-8 text-center text-gray-400 text-sm">
            <p>© 2024 ADIBUS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
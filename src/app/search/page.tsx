'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Search, Filter, Clock, Star, Users, ArrowLeft, Calendar, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'

interface Trip {
  id: string
  departureTime: string
  arrivalTime: string
  price: number
  availableSeats: number
  status: string
  route: {
    id: string
    fromCity: string
    toCity: string
    distance?: number
    duration?: number
  }
  operator: {
    id: string
    name: string
    rating?: number
    logo?: string
  }
  bus: {
    id: string
    busNumber: string
    type: string
    totalSeats: number
    amenities: string[]
  }
}

export default function SearchResults() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [filters, setFilters] = useState({
    priceRange: [0, 2000],
    busTypes: [] as string[],
    operators: [] as string[],
    departureTime: [] as string[]
  })

  const from = searchParams.get('from') || ''
  const to = searchParams.get('to') || ''
  const date = searchParams.get('date') || ''
  const passengers = searchParams.get('passengers') || '1'

  useEffect(() => {
    searchBuses()
  }, [from, to, date, passengers])

  const searchBuses = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        from,
        to,
        date,
        passengers
      })
      
      const response = await fetch(`/api/buses/search?${params}`)
      const data = await response.json()
      
      if (response.ok) {
        setTrips(data.trips)
      } else {
        console.error('Search failed:', data.error)
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectSeats = (tripId: string) => {
    const params = new URLSearchParams({
      tripId,
      passengers: passengers
    })
    
    router.push(`/seat-selection?${params.toString()}`)
  }

  const formatTime = (timeString: string) => {
    const date = new Date(timeString)
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    })
  }

  const formatDate = (timeString: string) => {
    const date = new Date(timeString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const formatDuration = (minutes?: number) => {
    if (!minutes) return 'N/A'
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  const busTypes = ['STANDARD', 'DELUXE', 'LUXURY', 'SLEEPER', 'SEMI_SLEEPER', 'VOLVO']
  const departureTimeSlots = [
    { label: 'Early Morning (6AM-9AM)', value: '06:00-09:00' },
    { label: 'Morning (9AM-12PM)', value: '09:00-12:00' },
    { label: 'Afternoon (12PM-3PM)', value: '12:00-15:00' },
    { label: 'Evening (3PM-6PM)', value: '15:00-18:00' },
    { label: 'Night (6PM-9PM)', value: '18:00-21:00' },
    { label: 'Late Night (9PM-12AM)', value: '21:00-24:00' }
  ]

  const filteredTrips = trips.filter(trip => {
    const priceMatch = trip.price >= filters.priceRange[0] && trip.price <= filters.priceRange[1]
    const busTypeMatch = filters.busTypes.length === 0 || filters.busTypes.includes(trip.bus.type)
    const operatorMatch = filters.operators.length === 0 || filters.operators.includes(trip.operator.name)
    
    return priceMatch && busTypeMatch && operatorMatch
  })

  const FiltersContent = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h3 className="font-medium mb-3">Price Range</h3>
        <div className="space-y-2">
          <Slider
            value={filters.priceRange}
            onValueChange={(value) => setFilters({...filters, priceRange: value})}
            max={2000}
            step={50}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>₹{filters.priceRange[0]}</span>
            <span>₹{filters.priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Bus Types */}
      <div>
        <h3 className="font-medium mb-3">Bus Type</h3>
        <div className="space-y-2">
          {busTypes.map(type => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={type}
                checked={filters.busTypes.includes(type)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setFilters({...filters, busTypes: [...filters.busTypes, type]})
                  } else {
                    setFilters({...filters, busTypes: filters.busTypes.filter(t => t !== type)})
                  }
                }}
              />
              <label htmlFor={type} className="text-sm">{type}</label>
            </div>
          ))}
        </div>
      </div>

      {/* Departure Time */}
      <div>
        <h3 className="font-medium mb-3">Departure Time</h3>
        <div className="space-y-2">
          {departureTimeSlots.map(slot => (
            <div key={slot.value} className="flex items-center space-x-2">
              <Checkbox
                id={slot.value}
                checked={filters.departureTime.includes(slot.value)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setFilters({...filters, departureTime: [...filters.departureTime, slot.value]})
                  } else {
                    setFilters({...filters, departureTime: filters.departureTime.filter(t => t !== slot.value)})
                  }
                }}
              />
              <label htmlFor={slot.value} className="text-sm">{slot.label}</label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Searching for buses...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={() => router.back()}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-lg md:text-xl font-semibold">
                  {from} to {to}
                </h1>
                <p className="text-sm text-gray-600">
                  {formatDate(date)} • {passengers} Passenger{passengers !== '1' ? 's' : ''}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {/* Mobile Filters */}
              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <div className="mt-8">
                    <h2 className="font-semibold mb-4">Filters</h2>
                    <FiltersContent />
                  </div>
                </SheetContent>
              </Sheet>
              
              <Button onClick={searchBuses} variant="outline" size="sm">
                <Search className="w-4 h-4 mr-2" />
                Search Again
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FiltersContent />
              </CardContent>
            </Card>
          </div>

          {/* Search Results */}
          <div className="flex-1">
            {filteredTrips.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <div className="text-gray-500">
                    <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <h3 className="text-lg font-medium mb-2">No buses found</h3>
                    <p>Try adjusting your filters or search criteria</p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredTrips.map((trip) => (
                  <Card key={trip.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start space-x-4 mb-4">
                            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                              <span className="text-gray-600 font-bold">
                                {trip.operator.name.charAt(0)}
                              </span>
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">{trip.operator.name}</h3>
                              <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2 text-sm text-gray-600">
                                <div className="flex items-center">
                                  <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                                  <span>{trip.operator.rating || 'N/A'}</span>
                                </div>
                                <span className="hidden sm:inline">•</span>
                                <span>{trip.bus.busNumber}</span>
                                <Badge variant="secondary" className="text-xs w-fit">{trip.bus.type}</Badge>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mb-4">
                            <div className="text-center">
                              <p className="text-xl md:text-2xl font-bold">{formatTime(trip.departureTime)}</p>
                              <p className="text-sm text-gray-600">{formatDate(trip.departureTime)}</p>
                            </div>
                            <div className="flex-1 flex items-center px-4">
                              <div className="flex-1 border-t-2 border-dashed border-gray-300"></div>
                              <div className="px-4 text-center">
                                <Clock className="w-4 h-4 mx-auto mb-1 text-gray-500" />
                                <p className="text-sm text-gray-600">{formatDuration(trip.route.duration)}</p>
                              </div>
                              <div className="flex-1 border-t-2 border-dashed border-gray-300"></div>
                            </div>
                            <div className="text-center">
                              <p className="text-xl md:text-2xl font-bold">{formatTime(trip.arrivalTime)}</p>
                              <p className="text-sm text-gray-600">{formatDate(trip.arrivalTime)}</p>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                              <div className="flex items-center text-sm text-gray-600">
                                <Users className="w-4 h-4 mr-1" />
                                <span>{trip.availableSeats} seats left</span>
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {trip.bus.amenities.slice(0, 3).map((amenity, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {amenity}
                                  </Badge>
                                ))}
                                {trip.bus.amenities.length > 3 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{trip.bus.amenities.length - 3} more
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xl md:text-2xl font-bold text-blue-600">₹{trip.price}</p>
                              <Button 
                                onClick={() => handleSelectSeats(trip.id)}
                                className="mt-2 w-full sm:w-auto"
                              >
                                Select Seats
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
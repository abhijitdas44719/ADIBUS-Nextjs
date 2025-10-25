'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { ArrowLeft, Users, Wifi, Battery, Tv, Wind, Coffee } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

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

interface Seat {
  id: string
  seatNumber: string
  seatType: string
  isAvailable: boolean
  price: number
  isSelected: boolean
}

export default function SeatSelection() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [trip, setTrip] = useState<Trip | null>(null)
  const [seats, setSeats] = useState<Seat[]>([])
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([])
  const [loading, setLoading] = useState(true)

  const tripId = searchParams.get('tripId')
  const passengers = parseInt(searchParams.get('passengers') || '1')

  useEffect(() => {
    if (tripId) {
      fetchTripDetails()
    }
  }, [tripId])

  const fetchTripDetails = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/trips/${tripId}`)
      const data = await response.json()
      
      if (response.ok) {
        setTrip(data.trip)
        generateSeatLayout(data.trip)
      } else {
        console.error('Failed to fetch trip details:', data.error)
      }
    } catch (error) {
      console.error('Error fetching trip details:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateSeatLayout = (tripData: Trip) => {
    const layout = []
    const totalSeats = tripData.bus.totalSeats
    const rows = Math.ceil(totalSeats / 4)
    
    for (let row = 1; row <= rows; row++) {
      for (let col = 1; col <= 4; col++) {
        const seatNumber = `${row}${String.fromCharCode(64 + col)}`
        const seatId = `seat-${seatNumber}`
        
        // Skip middle seats for aisle
        if (col === 2 && row === Math.floor(rows / 2)) continue
        if (col === 3 && row === Math.floor(rows / 2)) continue
        
        layout.push({
          id: seatId,
          seatNumber,
          seatType: col === 1 || col === 4 ? 'WINDOW' : 'AISLE',
          isAvailable: Math.random() > 0.3, // Random availability for demo
          price: tripData.price,
          isSelected: false
        })
      }
    }
    
    setSeats(layout.slice(0, totalSeats))
  }

  const toggleSeatSelection = (seat: Seat) => {
    if (!seat.isAvailable) return
    
    const newSeats = seats.map(s => 
      s.id === seat.id ? { ...s, isSelected: !s.isSelected } : s
    )
    
    const newSelectedSeats = newSeats.filter(s => s.isSelected)
    
    if (newSelectedSeats.length <= passengers) {
      setSeats(newSeats)
      setSelectedSeats(newSelectedSeats)
    }
  }

  const getSeatColor = (seat: Seat) => {
    if (!seat.isAvailable) return 'bg-gray-300 cursor-not-allowed'
    if (seat.isSelected) return 'bg-blue-600 text-white'
    return 'bg-green-100 hover:bg-green-200 cursor-pointer'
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

  const getTotalPrice = () => {
    return selectedSeats.reduce((total, seat) => total + seat.price, 0)
  }

  const proceedToBooking = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat')
      return
    }
    
    const params = new URLSearchParams({
      tripId: tripId!,
      passengers: passengers.toString(),
      seats: selectedSeats.map(s => s.seatNumber).join(','),
      totalPrice: getTotalPrice().toString()
    })
    
    router.push(`/booking?${params.toString()}`)
  }

  const getAmenityIcon = (amenity: string) => {
    const icons: { [key: string]: JSX.Element } = {
      'WiFi': <Wifi className="w-4 h-4" />,
      'Charging Point': <Battery className="w-4 h-4" />,
      'TV': <Tv className="w-4 h-4" />,
      'AC': <Wind className="w-4 h-4" />,
      'Water Bottle': <Coffee className="w-4 h-4" />
    }
    return icons[amenity] || <div className="w-4 h-4" />
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading seat selection...</p>
        </div>
      </div>
    )
  }

  if (!trip) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Trip not found</p>
          <Button onClick={() => router.back()} className="mt-4">
            Go Back
          </Button>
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
                <h1 className="text-xl font-semibold">Select Seats</h1>
                <p className="text-sm text-gray-600">
                  {trip.route.fromCity} to {trip.route.toCity} • {passengers} Passenger{passengers !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Price</p>
              <p className="text-2xl font-bold text-blue-600">₹{getTotalPrice()}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Bus Details */}
          <div className="xl:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Bus Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-600 font-bold">
                        {trip.operator.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{trip.operator.name}</h3>
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2 text-sm text-gray-600">
                        <span>{trip.bus.busNumber}</span>
                        <span className="hidden sm:inline">•</span>
                        <Badge variant="secondary">{trip.bus.type}</Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">{formatTime(trip.departureTime)}</p>
                    <p className="text-sm text-gray-600">{formatDate(trip.departureTime)}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
                  <div className="flex flex-wrap gap-2">
                    {trip.bus.amenities.slice(0, 5).map((amenity, index) => (
                      <div key={index} className="flex items-center space-x-1 text-sm text-gray-600">
                        {getAmenityIcon(amenity)}
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">{formatTime(trip.arrivalTime)}</p>
                    <p className="text-sm text-gray-600">{formatDate(trip.arrivalTime)}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm text-gray-600 gap-2">
                  <span>Duration: {formatDuration(trip.route.duration)}</span>
                  <span>Available Seats: {trip.availableSeats}</span>
                </div>
              </CardContent>
            </Card>

            {/* Seat Layout */}
            <Card>
              <CardHeader>
                <CardTitle>Select Your Seats</CardTitle>
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 text-sm space-y-2 sm:space-y-0">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-green-100 border rounded"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded flex items-center justify-center text-xs">
                      ✓
                    </div>
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gray-300 rounded"></div>
                    <span>Occupied</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="bg-gray-800 text-white text-center py-2 rounded-t-lg">
                    <div className="text-sm">FRONT</div>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-b-lg overflow-x-auto">
                    <div className="grid grid-cols-5 gap-2 min-w-max max-w-md mx-auto">
                      {seats.map((seat) => (
                        <div key={seat.id} className="relative">
                          <button
                            onClick={() => toggleSeatSelection(seat)}
                            className={`w-10 h-10 rounded border text-xs font-medium transition-colors ${getSeatColor(seat)}`}
                            disabled={!seat.isAvailable}
                          >
                            {seat.seatNumber}
                          </button>
                          {seat.seatType === 'WINDOW' && (
                            <div className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-1 h-6 bg-blue-200 rounded-r"></div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 text-center">
                      <div className="inline-block bg-gray-300 h-2 w-16 rounded"></div>
                      <div className="text-xs text-gray-600 mt-1">AISLE</div>
                    </div>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                  <div>
                    <p className="text-sm text-gray-600">
                      Selected Seats: {selectedSeats.map(s => s.seatNumber).join(', ') || 'None'}
                    </p>
                    <p className="text-sm text-gray-600">
                      Base Price: ₹{trip.price} per seat
                    </p>
                  </div>
                  <Button 
                    onClick={proceedToBooking}
                    disabled={selectedSeats.length === 0}
                    className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto"
                  >
                    Continue to Booking
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="xl:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Journey Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">From:</span>
                      <span className="font-medium">{trip.route.fromCity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">To:</span>
                      <span className="font-medium">{trip.route.toCity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">{formatDate(trip.departureTime)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Departure:</span>
                      <span className="font-medium">{formatTime(trip.departureTime)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Arrival:</span>
                      <span className="font-medium">{formatTime(trip.arrivalTime)}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold mb-2">Passenger & Seats</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Passengers:</span>
                      <span className="font-medium">{passengers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Seats Selected:</span>
                      <span className="font-medium">{selectedSeats.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Seat Numbers:</span>
                      <span className="font-medium text-xs">
                        {selectedSeats.map(s => s.seatNumber).join(', ') || 'None'}
                      </span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold mb-2">Price Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Base Price ({selectedSeats.length} seats):</span>
                      <span className="font-medium">₹{getTotalPrice()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Taxes & Fees:</span>
                      <span className="font-medium">₹0</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-blue-600">₹{getTotalPrice()}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-xs text-blue-800">
                    <strong>Note:</strong> Selected seats will be held for 10 minutes. Complete your booking within this time.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
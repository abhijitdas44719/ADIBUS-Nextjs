'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { ArrowLeft, Check, Download, Mail, Phone, MapPin, Calendar, Clock, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

interface Booking {
  id: string
  pnr: string
  trip: {
    id: string
    departureTime: string
    arrivalTime: string
    route: {
      fromCity: string
      toCity: string
    }
    operator: {
      name: string
    }
  }
  passengers: any[]
  seats: string[]
  totalAmount: number
  paymentStatus: string
  bookingStatus: string
  createdAt: string
}

export default function BookingConfirmation() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [booking, setBooking] = useState<Booking | null>(null)
  const [loading, setLoading] = useState(true)

  const bookingId = searchParams.get('bookingId')

  useEffect(() => {
    if (bookingId) {
      fetchBookingDetails()
    }
  }, [bookingId])

  const fetchBookingDetails = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/bookings/${bookingId}`)
      const data = await response.json()
      
      if (response.ok) {
        setBooking(data.booking)
      } else {
        console.error('Failed to fetch booking details:', data.error)
      }
    } catch (error) {
      console.error('Error fetching booking details:', error)
    } finally {
      setLoading(false)
    }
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
      day: 'numeric',
      year: 'numeric'
    })
  }

  const formatBookingDate = (timeString: string) => {
    const date = new Date(timeString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleDownloadTicket = () => {
    // TODO: Implement ticket download functionality
    alert('Ticket download functionality will be implemented soon!')
  }

  const handleEmailTicket = () => {
    // TODO: Implement email ticket functionality
    alert('Ticket email functionality will be implemented soon!')
  }

  const handleNewSearch = () => {
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    )
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Booking not found</p>
          <Button onClick={() => router.push('/')} className="mt-4">
            Go to Home
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={() => router.back()}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-xl font-semibold">Booking Confirmation</h1>
                <p className="text-sm text-gray-600">PNR: {booking.pnr}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="default" className="bg-green-100 text-green-800">
                <Check className="w-3 h-3 mr-1" />
                {booking.bookingStatus}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {/* Success Message */}
          <Card className="mb-6 border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-green-800">Booking Confirmed!</h2>
                  <p className="text-green-600">Your bus tickets have been successfully booked</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Booking Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Trip Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Trip Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        <span className="text-gray-600 font-bold">
                          {booking.trip.operator.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{booking.trip.operator.name}</h3>
                        <p className="text-sm text-gray-600">Bus Service</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">PNR</p>
                      <p className="font-mono font-bold">{booking.pnr}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 mb-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold">{formatTime(booking.trip.departureTime)}</p>
                      <p className="text-sm text-gray-600">{formatDate(booking.trip.departureTime)}</p>
                      <p className="font-medium">{booking.trip.route.fromCity}</p>
                    </div>
                    <div className="flex-1 flex items-center">
                      <div className="flex-1 border-t-2 border-dashed border-gray-300"></div>
                      <div className="px-4 text-center">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 text-xs font-bold">→</span>
                        </div>
                      </div>
                      <div className="flex-1 border-t-2 border-dashed border-gray-300"></div>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold">{formatTime(booking.trip.arrivalTime)}</p>
                      <p className="text-sm text-gray-600">{formatDate(booking.trip.arrivalTime)}</p>
                      <p className="font-medium">{booking.trip.route.toCity}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>Booked on {formatBookingDate(booking.createdAt)}</span>
                    </div>
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      <span>{booking.passengers.length} Passenger(s)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Passenger Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Passenger Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {booking.passengers.map((passenger, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{passenger.name}</h4>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                              <span>Age: {passenger.age}</span>
                              <span>Gender: {passenger.gender}</span>
                              <div className="flex items-center">
                                <Phone className="w-3 h-3 mr-1" />
                                <span>{passenger.phone}</span>
                              </div>
                              <div className="flex items-center">
                                <Mail className="w-3 h-3 mr-1" />
                                <span>{passenger.email}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="outline">Seat {booking.seats[index]}</Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Payment Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Status</span>
                      <Badge variant={booking.paymentStatus === 'COMPLETED' ? 'default' : 'secondary'}>
                        {booking.paymentStatus}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Amount</span>
                      <span className="font-semibold">₹{booking.totalAmount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method</span>
                      <span>Credit/Debit Card</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Actions Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    onClick={handleDownloadTicket}
                    className="w-full"
                    variant="outline"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download E-Ticket
                  </Button>

                  <Button 
                    onClick={handleEmailTicket}
                    className="w-full"
                    variant="outline"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email Ticket
                  </Button>

                  <Separator />

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-medium mb-2">Important Information</h3>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Please arrive at the boarding point 30 minutes before departure</li>
                      <li>• Carry a valid ID proof for verification</li>
                      <li>• Show this booking confirmation at the boarding point</li>
                      <li>• For any queries, contact our customer support</li>
                    </ul>
                  </div>

                  <Button 
                    onClick={handleNewSearch}
                    className="w-full"
                  >
                    Book Another Ticket
                  </Button>

                  <div className="text-center text-sm text-gray-500">
                    <p>Need help? Contact our support team</p>
                    <p className="font-medium text-blue-600">1800-123-4567</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
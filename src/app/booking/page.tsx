'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { ArrowLeft, User, Phone, Mail, CreditCard, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'

interface PassengerDetails {
  name: string
  age: string
  gender: string
  phone: string
  email: string
}

export default function Booking() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [trip, setTrip] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [passengers, setPassengers] = useState<PassengerDetails[]>([])
  const [bookingStep, setBookingStep] = useState<'details' | 'payment' | 'confirmation'>('details')

  const tripId = searchParams.get('tripId')
  const passengerCount = parseInt(searchParams.get('passengers') || '1')
  const selectedSeats = searchParams.get('seats')?.split(',') || []
  const totalPrice = parseFloat(searchParams.get('totalPrice') || '0')

  useEffect(() => {
    if (tripId) {
      fetchTripDetails()
      initializePassengers()
    }
  }, [tripId])

  const fetchTripDetails = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/trips/${tripId}`)
      const data = await response.json()
      
      if (response.ok) {
        setTrip(data.trip)
      } else {
        console.error('Failed to fetch trip details:', data.error)
      }
    } catch (error) {
      console.error('Error fetching trip details:', error)
    } finally {
      setLoading(false)
    }
  }

  const initializePassengers = () => {
    const initialPassengers: PassengerDetails[] = []
    for (let i = 0; i < passengerCount; i++) {
      initialPassengers.push({
        name: '',
        age: '',
        gender: '',
        phone: '',
        email: ''
      })
    }
    setPassengers(initialPassengers)
  }

  const updatePassenger = (index: number, field: keyof PassengerDetails, value: string) => {
    const updatedPassengers = [...passengers]
    updatedPassengers[index] = { ...updatedPassengers[index], [field]: value }
    setPassengers(updatedPassengers)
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

  const validatePassengerDetails = () => {
    for (const passenger of passengers) {
      if (!passenger.name || !passenger.age || !passenger.gender || !passenger.phone || !passenger.email) {
        alert('Please fill in all passenger details')
        return false
      }
    }
    return true
  }

  const handleProceedToPayment = () => {
    if (!validatePassengerDetails()) return
    setBookingStep('payment')
  }

  const handlePayment = async () => {
    // Simulate payment processing
    setBookingStep('confirmation')
    
    // Create booking
    try {
      const bookingData = {
        tripId,
        passengers,
        seats: selectedSeats,
        totalPrice,
        paymentMethod: 'credit_card'
      }
      
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bookingData)
      })
      
      const data = await response.json()
      
      if (response.ok) {
        console.log('Booking created:', data.booking)
      } else {
        console.error('Booking failed:', data.error)
      }
    } catch (error) {
      console.error('Error creating booking:', error)
    }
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
                <h1 className="text-xl font-semibold">Complete Your Booking</h1>
                <p className="text-sm text-gray-600">
                  {trip.route.fromCity} to {trip.route.toCity}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 ${bookingStep === 'details' ? 'text-blue-600' : 'text-green-600'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${bookingStep === 'details' ? 'bg-blue-600 text-white' : 'bg-green-600 text-white'}`}>
                  {bookingStep === 'confirmation' ? '✓' : '1'}
                </div>
                <span className="text-sm font-medium">Details</span>
              </div>
              <div className={`flex items-center space-x-2 ${bookingStep === 'payment' ? 'text-blue-600' : bookingStep === 'confirmation' ? 'text-green-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${bookingStep === 'payment' ? 'bg-blue-600 text-white' : bookingStep === 'confirmation' ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
                  {bookingStep === 'confirmation' ? '✓' : '2'}
                </div>
                <span className="text-sm font-medium">Payment</span>
              </div>
              <div className={`flex items-center space-x-2 ${bookingStep === 'confirmation' ? 'text-green-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${bookingStep === 'confirmation' ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
                  3
                </div>
                <span className="text-sm font-medium">Confirmation</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-6">
            {bookingStep === 'details' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Passenger Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {passengers.map((passenger, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <h3 className="font-semibold mb-4">Passenger {index + 1}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor={`name-${index}`}>Full Name *</Label>
                          <Input
                            id={`name-${index}`}
                            value={passenger.name}
                            onChange={(e) => updatePassenger(index, 'name', e.target.value)}
                            placeholder="Enter full name"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`age-${index}`}>Age *</Label>
                          <Input
                            id={`age-${index}`}
                            value={passenger.age}
                            onChange={(e) => updatePassenger(index, 'age', e.target.value)}
                            placeholder="Enter age"
                            type="number"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`gender-${index}`}>Gender *</Label>
                          <select
                            id={`gender-${index}`}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={passenger.gender}
                            onChange={(e) => updatePassenger(index, 'gender', e.target.value)}
                          >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div>
                          <Label htmlFor={`phone-${index}`}>Phone Number *</Label>
                          <Input
                            id={`phone-${index}`}
                            value={passenger.phone}
                            onChange={(e) => updatePassenger(index, 'phone', e.target.value)}
                            placeholder="Enter phone number"
                            type="tel"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <Label htmlFor={`email-${index}`}>Email Address *</Label>
                          <Input
                            id={`email-${index}`}
                            value={passenger.email}
                            onChange={(e) => updatePassenger(index, 'email', e.target.value)}
                            placeholder="Enter email address"
                            type="email"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <div className="flex justify-end">
                    <Button onClick={handleProceedToPayment} className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
                      Proceed to Payment
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {bookingStep === 'payment' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="w-5 h-5 mr-2" />
                    Payment Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold mb-4">Payment Method</h3>
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="radio" name="payment" defaultChecked />
                        <CreditCard className="w-5 h-5" />
                        <span>Credit/Debit Card</span>
                      </label>
                      <label className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="radio" name="payment" />
                        <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white text-xs">
                          U
                        </div>
                        <span>UPI</span>
                      </label>
                      <label className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="radio" name="payment" />
                        <div className="w-5 h-5 bg-green-600 rounded flex items-center justify-center text-white text-xs">
                          W
                        </div>
                        <span>Wallet</span>
                      </label>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold mb-4">Card Details</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input
                          id="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiry">Expiry Date</Label>
                          <Input
                            id="expiry"
                            placeholder="MM/YY"
                            maxLength={5}
                          />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            placeholder="123"
                            maxLength={3}
                            type="password"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="cardName">Cardholder Name</Label>
                        <Input
                          id="cardName"
                          placeholder="Enter cardholder name"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div className="text-sm text-blue-800">
                        <p className="font-semibold">Secure Payment</p>
                        <p>Your payment information is encrypted and secure. We never store your card details.</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
                    <Button variant="outline" onClick={() => setBookingStep('details')} className="w-full sm:w-auto">
                      Back to Details
                    </Button>
                    <Button onClick={handlePayment} className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
                      Pay ₹{totalPrice}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {bookingStep === 'confirmation' && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-center text-green-600">Booking Confirmed!</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white">
                      ✓
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Thank you for your booking!</h3>
                    <p className="text-gray-600">Your booking has been confirmed and tickets have been sent to your email.</p>
                  </div>

                  <div className="border rounded-lg p-4 text-left">
                    <h4 className="font-semibold mb-3">Booking Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">PNR:</span>
                        <span className="font-medium">ADIBUS123456</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Journey:</span>
                        <span className="font-medium">{trip.route.fromCity} to {trip.route.toCity}</span>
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
                        <span className="text-gray-600">Seats:</span>
                        <span className="font-medium">{selectedSeats.join(', ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Amount:</span>
                        <span className="font-medium text-green-600">₹{totalPrice}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:justify-center gap-4">
                    <Button variant="outline" onClick={() => router.push('/')} className="w-full sm:w-auto">
                      Back to Home
                    </Button>
                    <Button onClick={() => window.print()} className="w-full sm:w-auto">
                      Print Ticket
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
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
                  <h4 className="font-semibold mb-2">Bus Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Operator:</span>
                      <span className="font-medium">{trip.operator.name}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Bus Type:</span>
                      <Badge variant="secondary">{trip.bus.type}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bus Number:</span>
                      <span className="font-medium">{trip.bus.busNumber}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold mb-2">Seat Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Passengers:</span>
                      <span className="font-medium">{passengerCount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Seats:</span>
                      <span className="font-medium">{selectedSeats.join(', ')}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold mb-2">Price Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Base Fare:</span>
                      <span className="font-medium">₹{totalPrice}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Taxes & Fees:</span>
                      <span className="font-medium">₹0</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-blue-600">₹{totalPrice}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
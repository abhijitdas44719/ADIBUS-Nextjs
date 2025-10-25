import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { v4 as uuidv4 } from 'uuid'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { tripId, passengers, seats, totalPrice, paymentMethod } = body

    if (!tripId || !passengers || !seats || !totalPrice) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Generate unique PNR
    const pnr = 'ADIBUS' + Math.random().toString(36).substr(2, 9).toUpperCase()

    // Get trip details
    const trip = await db.trip.findUnique({
      where: { id: tripId },
      include: {
        route: true,
        bus: true
      }
    })

    if (!trip) {
      return NextResponse.json(
        { error: 'Trip not found' },
        { status: 404 }
      )
    }

    // Create booking
    const booking = await db.booking.create({
      data: {
        pnr,
        userId: 'user1', // Default user for demo
        tripId,
        operatorId: trip.route.operatorId,
        passengerInfo: JSON.stringify(passengers),
        seatInfo: JSON.stringify(seats),
        totalAmount: totalPrice,
        discountAmount: 0,
        finalAmount: totalPrice,
        paymentStatus: 'COMPLETED',
        paymentMethod,
        bookingStatus: 'CONFIRMED',
        qrCode: `QR_${pnr}`,
        eTicketUrl: `/ticket/${pnr}`
      }
    })

    // Update available seats
    await db.trip.update({
      where: { id: tripId },
      data: {
        availableSeats: trip.availableSeats - seats.length
      }
    })

    // Create booking seats records
    for (const seatNumber of seats) {
      await db.bookingSeat.create({
        data: {
          bookingId: booking.id,
          seatConfigId: `seat-${seatNumber}`, // Mock seat config ID
          seatNumber,
          price: totalPrice / seats.length,
          status: 'BOOKED'
        }
      })
    }

    // Create payment record
    await db.payment.create({
      data: {
        bookingId: booking.id,
        amount: totalPrice,
        paymentMethod,
        transactionId: 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        status: 'COMPLETED',
        gatewayResponse: JSON.stringify({ success: true })
      }
    })

    return NextResponse.json({ 
      success: true, 
      booking: {
        id: booking.id,
        pnr: booking.pnr,
        status: booking.bookingStatus,
        totalAmount: booking.finalAmount
      }
    })

  } catch (error) {
    console.error('Booking error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const bookingId = params.id

    if (!bookingId) {
      return NextResponse.json(
        { error: 'Booking ID is required' },
        { status: 400 }
      )
    }

    // Get booking details
    const booking = await db.booking.findFirst({
      where: {
        id: bookingId
      },
      include: {
        trip: {
          include: {
            route: {
              include: {
                operator: {
                  select: {
                    id: true,
                    name: true,
                    rating: true,
                    logo: true
                  }
                }
              }
            },
            bus: {
              select: {
                id: true,
                busNumber: true,
                type: true
              }
            }
          }
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true
          }
        }
      }
    })

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      )
    }

    // Format the response
    const formattedBooking = {
      id: booking.id,
      pnr: booking.pnr,
      trip: {
        id: booking.trip.id,
        departureTime: booking.trip.departureTime,
        arrivalTime: booking.trip.arrivalTime,
        route: {
          fromCity: booking.trip.route.fromCity,
          toCity: booking.trip.route.toCity
        },
        operator: {
          name: booking.trip.route.operator.name
        }
      },
      passengers: booking.passengerInfo ? JSON.parse(booking.passengerInfo) : [],
      seats: booking.seatInfo ? JSON.parse(booking.seatInfo) : [],
      totalAmount: booking.finalAmount,
      paymentStatus: booking.paymentStatus,
      bookingStatus: booking.bookingStatus,
      createdAt: booking.createdAt
    }

    return NextResponse.json({ booking: formattedBooking })

  } catch (error) {
    console.error('Booking details error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
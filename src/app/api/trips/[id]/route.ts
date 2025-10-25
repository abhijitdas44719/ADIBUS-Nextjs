import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const tripId = params.id

    if (!tripId) {
      return NextResponse.json(
        { error: 'Trip ID is required' },
        { status: 400 }
      )
    }

    const trip = await db.trip.findUnique({
      where: {
        id: tripId
      },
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
            type: true,
            totalSeats: true,
            amenities: true
          }
        }
      }
    })

    if (!trip) {
      return NextResponse.json(
        { error: 'Trip not found' },
        { status: 404 }
      )
    }

    // Format the response
    const formattedTrip = {
      id: trip.id,
      departureTime: trip.departureTime,
      arrivalTime: trip.arrivalTime,
      price: trip.price,
      availableSeats: trip.availableSeats,
      status: trip.status,
      route: {
        id: trip.route.id,
        fromCity: trip.route.fromCity,
        toCity: trip.route.toCity,
        distance: trip.route.distance,
        duration: trip.route.duration
      },
      operator: trip.route.operator,
      bus: {
        id: trip.bus.id,
        busNumber: trip.bus.busNumber,
        type: trip.bus.type,
        totalSeats: trip.bus.totalSeats,
        amenities: trip.bus.amenities ? JSON.parse(trip.bus.amenities) : []
      }
    }

    return NextResponse.json({ trip: formattedTrip })

  } catch (error) {
    console.error('Trip details error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
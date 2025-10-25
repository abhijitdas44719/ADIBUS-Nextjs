import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { busDataService } from '@/lib/busDataService'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const from = searchParams.get('from')
    const to = searchParams.get('to')
    const date = searchParams.get('date')
    const passengers = searchParams.get('passengers')
    const busType = searchParams.get('busType')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')

    if (!from || !to || !date) {
      return NextResponse.json(
        { error: 'Missing required parameters: from, to, date' },
        { status: 400 }
      )
    }

    // Initialize the bus data service for real-time data
    await busDataService.initialize()

    // Parse the date and get the start and end of the day
    const searchDate = new Date(date)
    const startOfDay = new Date(searchDate.setHours(0, 0, 0, 0))
    const endOfDay = new Date(searchDate.setHours(23, 59, 59, 999))

    // First, try to get real-time data from the service
    const realTimeFilters = {
      fromCity: from,
      toCity: to,
      date: date,
      passengers: passengers ? parseInt(passengers) : 1,
      ...(busType && { busType }),
      ...(minPrice && { minPrice: parseFloat(minPrice) }),
      ...(maxPrice && { maxPrice: parseFloat(maxPrice) })
    }

    const realTimeBuses = await busDataService.searchBuses(realTimeFilters)
    const routeInfo = await busDataService.getRouteInfo(from, to)

    // Find routes matching the search criteria in database
    const routes = await db.route.findMany({
      where: {
        fromCity: {
          contains: from
        },
        toCity: {
          contains: to
        },
        isActive: true
      },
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
    })

    let databaseTrips = []

    if (routes.length > 0) {
      // Get trips for these routes on the specified date
      const routeIds = routes.map(route => route.id)
      const trips = await db.trip.findMany({
        where: {
          routeId: {
            in: routeIds
          },
          departureTime: {
            gte: startOfDay,
            lte: endOfDay
          },
          isActive: true,
          status: 'SCHEDULED',
          availableSeats: {
            gte: parseInt(passengers || '1')
          }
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
        },
        orderBy: {
          departureTime: 'asc'
        }
      })

      // Format the database trips
      databaseTrips = trips.map(trip => ({
        id: trip.id,
        departureTime: trip.departureTime,
        arrivalTime: trip.arrivalTime,
        price: trip.price,
        availableSeats: trip.availableSeats,
        status: trip.status,
        source: 'database',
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
      }))
    }

    // Combine real-time data with database data
    const allTrips = [
      ...databaseTrips,
      ...realTimeBuses.map(bus => ({
        id: `realtime-${bus.id}`,
        departureTime: new Date(`${date}T${bus.departureTime}:00`),
        arrivalTime: new Date(`${date}T${bus.arrivalTime}:00`),
        price: bus.price,
        availableSeats: bus.availableSeats,
        status: 'SCHEDULED',
        source: 'realtime',
        route: {
          fromCity: bus.fromCity,
          toCity: bus.toCity,
          distance: routeInfo ? routeInfo.distance : null,
          duration: routeInfo ? routeInfo.duration : null
        },
        operator: {
          name: bus.operatorName,
          rating: bus.rating
        },
        bus: {
          type: bus.busType,
          totalSeats: bus.availableSeats + 5, // Estimate total seats
          amenities: bus.amenities
        }
      }))
    ]

    // Apply additional filters
    const filteredTrips = allTrips.filter(trip => {
      if (minPrice && trip.price < parseFloat(minPrice)) return false
      if (maxPrice && trip.price > parseFloat(maxPrice)) return false
      if (busType && !trip.bus.type.toLowerCase().includes(busType.toLowerCase())) return false
      return true
    })

    // Sort by departure time
    filteredTrips.sort((a, b) => new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime())

    return NextResponse.json({
      success: true,
      data: {
        trips: filteredTrips,
        filters: realTimeFilters,
        routeInfo,
        totalBuses: filteredTrips.length,
        searchPerformed: new Date().toISOString(),
        sources: {
          database: databaseTrips.length,
          realtime: realTimeBuses.length
        }
      }
    })

  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
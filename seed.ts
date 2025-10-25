import { db } from './src/lib/db'

async function main() {
  console.log('Start seeding...')

  // Create sample operators
  const operators = await Promise.all([
    db.operator.create({
      data: {
        name: 'Express Travels',
        email: 'express@adibus.com',
        phone: '+91-9876543210',
        address: 'Mumbai, Maharashtra',
        description: 'Premium bus service with modern amenities',
        kycStatus: 'APPROVED',
        isActive: true,
        rating: 4.5,
        totalTrips: 1200
      }
    }),
    db.operator.create({
      data: {
        name: 'CityLink Bus',
        email: 'citylink@adibus.com',
        phone: '+91-9876543211',
        address: 'Delhi, NCR',
        description: 'Reliable and affordable bus service',
        kycStatus: 'APPROVED',
        isActive: true,
        rating: 4.3,
        totalTrips: 980
      }
    }),
    db.operator.create({
      data: {
        name: 'Royal Cruiser',
        email: 'royal@adibus.com',
        phone: '+91-9876543212',
        address: 'Bangalore, Karnataka',
        description: 'Luxury bus service with premium features',
        kycStatus: 'APPROVED',
        isActive: true,
        rating: 4.7,
        totalTrips: 850
      }
    })
  ])

  // Create sample buses
  const buses = await Promise.all([
    db.bus.create({
      data: {
        busNumber: 'EXP-001',
        operatorId: operators[0].id,
        type: 'DELUXE',
        totalSeats: 45,
        seatLayout: JSON.stringify({
          rows: 12,
          seatsPerRow: 4,
          layout: '2x2'
        }),
        amenities: JSON.stringify(['WiFi', 'AC', 'Charging Point', 'TV', 'Water Bottle']),
        isActive: true
      }
    }),
    db.bus.create({
      data: {
        busNumber: 'CITY-101',
        operatorId: operators[1].id,
        type: 'STANDARD',
        totalSeats: 40,
        seatLayout: JSON.stringify({
          rows: 10,
          seatsPerRow: 4,
          layout: '2x2'
        }),
        amenities: JSON.stringify(['AC', 'Charging Point']),
        isActive: true
      }
    }),
    db.bus.create({
      data: {
        busNumber: 'ROYAL-501',
        operatorId: operators[2].id,
        type: 'LUXURY',
        totalSeats: 35,
        seatLayout: JSON.stringify({
          rows: 12,
          seatsPerRow: 3,
          layout: '2x1'
        }),
        amenities: JSON.stringify(['WiFi', 'AC', 'Charging Point', 'TV', 'Water Bottle', 'Blanket', 'Snacks']),
        isActive: true
      }
    })
  ])

  // Create sample routes
  const routes = await Promise.all([
    db.route.create({
      data: {
        operatorId: operators[0].id,
        fromCity: 'Mumbai',
        toCity: 'Pune',
        distance: 150,
        duration: 180,
        isActive: true
      }
    }),
    db.route.create({
      data: {
        operatorId: operators[1].id,
        fromCity: 'Delhi',
        toCity: 'Jaipur',
        distance: 280,
        duration: 300,
        isActive: true
      }
    }),
    db.route.create({
      data: {
        operatorId: operators[2].id,
        fromCity: 'Bangalore',
        toCity: 'Chennai',
        distance: 350,
        duration: 420,
        isActive: true
      }
    }),
    db.route.create({
      data: {
        operatorId: operators[0].id,
        fromCity: 'Mumbai',
        toCity: 'Goa',
        distance: 590,
        duration: 600,
        isActive: true
      }
    })
  ])

  // Create sample trips for the next 7 days
  const today = new Date()
  for (let i = 0; i < 7; i++) {
    const tripDate = new Date(today)
    tripDate.setDate(today.getDate() + i)

    await Promise.all([
      db.trip.create({
        data: {
          routeId: routes[0].id,
          busId: buses[0].id,
          departureTime: new Date(tripDate.setHours(8, 0, 0, 0)),
          arrivalTime: new Date(tripDate.setHours(11, 0, 0, 0)),
          price: 299,
          availableSeats: 45,
          status: 'SCHEDULED',
          isActive: true
        }
      }),
      db.trip.create({
        data: {
          routeId: routes[0].id,
          busId: buses[0].id,
          departureTime: new Date(tripDate.setHours(14, 0, 0, 0)),
          arrivalTime: new Date(tripDate.setHours(17, 0, 0, 0)),
          price: 349,
          availableSeats: 45,
          status: 'SCHEDULED',
          isActive: true
        }
      }),
      db.trip.create({
        data: {
          routeId: routes[1].id,
          busId: buses[1].id,
          departureTime: new Date(tripDate.setHours(6, 30, 0, 0)),
          arrivalTime: new Date(tripDate.setHours(11, 30, 0, 0)),
          price: 399,
          availableSeats: 40,
          status: 'SCHEDULED',
          isActive: true
        }
      }),
      db.trip.create({
        data: {
          routeId: routes[2].id,
          busId: buses[2].id,
          departureTime: new Date(tripDate.setHours(9, 0, 0, 0)),
          arrivalTime: new Date(tripDate.setHours(16, 0, 0, 0)),
          price: 599,
          availableSeats: 35,
          status: 'SCHEDULED',
          isActive: true
        }
      })
    ])
  }

  // Create sample users
  await Promise.all([
    db.user.create({
      data: {
        email: 'user1@example.com',
        name: 'John Doe',
        phone: '+91-9876543210',
        password: 'password123',
        role: 'USER',
        isActive: true
      }
    }),
    db.user.create({
      data: {
        email: 'user2@example.com',
        name: 'Jane Smith',
        phone: '+91-9876543211',
        password: 'password123',
        role: 'USER',
        isActive: true
      }
    })
  ])

  // Create sample admins
  await Promise.all([
    db.admin.create({
      data: {
        email: 'superadmin@adibus.com',
        name: 'Super Admin',
        password: 'admin123',
        role: 'SUPER_ADMIN',
        permissions: JSON.stringify(['all']),
        isActive: true
      }
    }),
    db.admin.create({
      data: {
        email: 'operations@adibus.com',
        name: 'Operations Manager',
        password: 'admin123',
        role: 'OPERATIONS',
        permissions: JSON.stringify(['manage_operators', 'manage_routes', 'manage_buses', 'manage_trips']),
        isActive: true
      }
    })
  ])

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await db.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await db.$disconnect()
    process.exit(1)
  })
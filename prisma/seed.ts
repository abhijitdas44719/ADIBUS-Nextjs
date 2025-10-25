import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create test users
  const hashedPassword = await bcrypt.hash('password123', 10)
  
  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+91 9876543210',
        password: hashedPassword,
      },
    }),
    prisma.user.create({
      data: {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+91 9876543211',
        password: hashedPassword,
      },
    }),
  ])

  // Create admin users
  const adminPassword = await bcrypt.hash('admin123', 10)
  
  const admins = await Promise.all([
    prisma.admin.create({
      data: {
        name: 'Super Admin',
        email: 'admin@adibus.com',
        password: adminPassword,
        role: 'SUPER_ADMIN',
      },
    }),
    prisma.admin.create({
      data: {
        name: 'Operations Admin',
        email: 'operations@adibus.com',
        password: adminPassword,
        role: 'OPERATIONS',
      },
    }),
  ])

  // Create operators with real bus company names
  const operatorPassword = await bcrypt.hash('operator123', 10)
  
  const operators = await Promise.all([
    prisma.operator.create({
      data: {
        name: 'Express Travels',
        email: 'express@adibus.com',
        phone: '+91 22 2345 6789',
        password: operatorPassword,
        address: 'Mumbai, Maharashtra',
        description: 'Premium bus service with luxury coaches',
        kycStatus: 'APPROVED',
        isActive: true,
        rating: 4.5,
        totalTrips: 145,
        createdBy: admins[0].id,
      },
    }),
    prisma.operator.create({
      data: {
        name: 'CityLink Bus',
        email: 'citylink@adibus.com',
        phone: '+91 22 3456 7890',
        password: operatorPassword,
        address: 'Pune, Maharashtra',
        description: 'Reliable intercity bus service',
        kycStatus: 'APPROVED',
        isActive: true,
        rating: 4.3,
        totalTrips: 98,
        createdBy: admins[0].id,
      },
    }),
    prisma.operator.create({
      data: {
        name: 'Royal Cruiser',
        email: 'royal@adibus.com',
        phone: '+91 22 4567 8901',
        password: operatorPassword,
        address: 'Bangalore, Karnataka',
        description: 'Luxury travel with comfort',
        kycStatus: 'APPROVED',
        isActive: true,
        rating: 4.7,
        totalTrips: 67,
        createdBy: admins[0].id,
      },
    }),
    prisma.operator.create({
      data: {
        name: 'VRL Travels',
        email: 'vrl@adibus.com',
        phone: '+91 22 5678 9012',
        password: operatorPassword,
        address: 'Hubli, Karnataka',
        description: 'One of the largest bus operators in South India',
        kycStatus: 'APPROVED',
        isActive: true,
        rating: 4.2,
        totalTrips: 234,
        createdBy: admins[0].id,
      },
    }),
    prisma.operator.create({
      data: {
        name: 'SRS Travels',
        email: 'srs@adibus.com',
        phone: '+91 22 6789 0123',
        password: operatorPassword,
        address: 'Bangalore, Karnataka',
        description: 'Comfortable and safe journey guaranteed',
        kycStatus: 'APPROVED',
        isActive: true,
        rating: 4.4,
        totalTrips: 189,
        createdBy: admins[0].id,
      },
    }),
  ])

  // Create buses for each operator
  const buses = await Promise.all([
    // Express Travels buses
    prisma.bus.create({
      data: {
        busNumber: 'MH-12-AB-1234',
        operatorId: operators[0].id,
        type: 'VOLVO',
        totalSeats: 45,
        seatLayout: JSON.stringify({ rows: 12, layout: '2-2' }),
        amenities: JSON.stringify(['WiFi', 'Charging Point', 'AC', 'Blanket', 'Water Bottle']),
      },
    }),
    prisma.bus.create({
      data: {
        busNumber: 'MH-12-AB-1235',
        operatorId: operators[0].id,
        type: 'DELUXE',
        totalSeats: 40,
        seatLayout: JSON.stringify({ rows: 10, layout: '2-2' }),
        amenities: JSON.stringify(['AC', 'Charging Point', 'Water Bottle']),
      },
    }),
    
    // CityLink Bus buses
    prisma.bus.create({
      data: {
        busNumber: 'MH-14-CD-5678',
        operatorId: operators[1].id,
        type: 'STANDARD',
        totalSeats: 36,
        seatLayout: JSON.stringify({ rows: 9, layout: '2-2' }),
        amenities: JSON.stringify(['AC', 'Water Bottle']),
      },
    }),
    
    // Royal Cruiser buses
    prisma.bus.create({
      data: {
        busNumber: 'KA-05-EF-9012',
        operatorId: operators[2].id,
        type: 'LUXURY',
        totalSeats: 32,
        seatLayout: JSON.stringify({ rows: 8, layout: '2-2' }),
        amenities: JSON.stringify(['WiFi', 'Charging Point', 'AC', 'Blanket', 'Water Bottle', 'Snacks']),
      },
    }),
    
    // VRL Travels buses
    prisma.bus.create({
      data: {
        busNumber: 'KA-19-GH-3456',
        operatorId: operators[3].id,
        type: 'SLEEPER',
        totalSeats: 30,
        seatLayout: JSON.stringify({ rows: 10, layout: '1-1' }),
        amenities: JSON.stringify(['AC', 'Blanket', 'Water Bottle', 'Reading Light']),
      },
    }),
    
    // SRS Travels buses
    prisma.bus.create({
      data: {
        busNumber: 'KA-41-IJ-7890',
        operatorId: operators[4].id,
        type: 'SEMI_SLEEPER',
        totalSeats: 42,
        seatLayout: JSON.stringify({ rows: 12, layout: '2-1' }),
        amenities: JSON.stringify(['AC', 'Charging Point', 'Water Bottle']),
      },
    }),
  ])

  // Create popular routes
  const routes = await Promise.all([
    // Mumbai-Pune routes
    prisma.route.create({
      data: {
        operatorId: operators[0].id,
        fromCity: 'Mumbai',
        toCity: 'Pune',
        distance: 150,
        duration: 180,
      },
    }),
    prisma.route.create({
      data: {
        operatorId: operators[1].id,
        fromCity: 'Mumbai',
        toCity: 'Pune',
        distance: 150,
        duration: 180,
      },
    }),
    
    // Bangalore-Chennai routes
    prisma.route.create({
      data: {
        operatorId: operators[2].id,
        fromCity: 'Bangalore',
        toCity: 'Chennai',
        distance: 350,
        duration: 420,
      },
    }),
    prisma.route.create({
      data: {
        operatorId: operators[4].id,
        fromCity: 'Bangalore',
        toCity: 'Chennai',
        distance: 350,
        duration: 420,
      },
    }),
    
    // Delhi-Jaipur routes
    prisma.route.create({
      data: {
        operatorId: operators[3].id,
        fromCity: 'Delhi',
        toCity: 'Jaipur',
        distance: 280,
        duration: 300,
      },
    }),
    
    // Hyderabad-Bangalore routes
    prisma.route.create({
      data: {
        operatorId: operators[2].id,
        fromCity: 'Hyderabad',
        toCity: 'Bangalore',
        distance: 570,
        duration: 600,
      },
    }),
    
    // Mumbai-Goa routes
    prisma.route.create({
      data: {
        operatorId: operators[0].id,
        fromCity: 'Mumbai',
        toCity: 'Goa',
        distance: 590,
        duration: 660,
      },
    }),
  ])

  // Create sample trips for today and tomorrow
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  const trips = await Promise.all([
    // Today's trips
    prisma.trip.create({
      data: {
        routeId: routes[0].id,
        busId: buses[0].id,
        departureTime: new Date(today.setHours(8, 0, 0, 0)),
        arrivalTime: new Date(today.setHours(11, 0, 0, 0)),
        price: 599,
        availableSeats: 45,
      },
    }),
    prisma.trip.create({
      data: {
        routeId: routes[0].id,
        busId: buses[1].id,
        departureTime: new Date(today.setHours(14, 0, 0, 0)),
        arrivalTime: new Date(today.setHours(17, 0, 0, 0)),
        price: 499,
        availableSeats: 40,
      },
    }),
    prisma.trip.create({
      data: {
        routeId: routes[2].id,
        busId: buses[4].id,
        departureTime: new Date(today.setHours(9, 0, 0, 0)),
        arrivalTime: new Date(today.setHours(16, 0, 0, 0)),
        price: 899,
        availableSeats: 30,
      },
    }),
    prisma.trip.create({
      data: {
        routeId: routes[4].id,
        busId: buses[3].id,
        departureTime: new Date(today.setHours(10, 0, 0, 0)),
        arrivalTime: new Date(today.setHours(15, 0, 0, 0)),
        price: 799,
        availableSeats: 32,
      },
    }),
    
    // Tomorrow's trips
    prisma.trip.create({
      data: {
        routeId: routes[0].id,
        busId: buses[0].id,
        departureTime: new Date(tomorrow.setHours(8, 0, 0, 0)),
        arrivalTime: new Date(tomorrow.setHours(11, 0, 0, 0)),
        price: 599,
        availableSeats: 45,
      },
    }),
    prisma.trip.create({
      data: {
        routeId: routes[2].id,
        busId: buses[4].id,
        departureTime: new Date(tomorrow.setHours(9, 0, 0, 0)),
        arrivalTime: new Date(tomorrow.setHours(16, 0, 0, 0)),
        price: 899,
        availableSeats: 30,
      },
    }),
  ])

  console.log('✅ Database seeded successfully!')
  console.log('\n📋 Login Credentials:')
  console.log('\n👤 Users:')
  console.log('  Email: john@example.com | Password: password123')
  console.log('  Email: jane@example.com | Password: password123')
  console.log('\n🔧 Admins:')
  console.log('  Email: admin@adibus.com | Password: admin123')
  console.log('  Email: operations@adibus.com | Password: admin123')
  console.log('\n🚌 Operators:')
  console.log('  Email: express@adibus.com | Password: operator123')
  console.log('  Email: citylink@adibus.com | Password: operator123')
  console.log('  Email: royal@adibus.com | Password: operator123')
  console.log('  Email: vrl@adibus.com | Password: operator123')
  console.log('  Email: srs@adibus.com | Password: operator123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
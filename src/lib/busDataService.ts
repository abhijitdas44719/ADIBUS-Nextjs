import ZAI from 'z-ai-web-dev-sdk'

export interface BusRoute {
  id: string
  fromCity: string
  toCity: string
  departureTime: string
  arrivalTime: string
  price: number
  operatorName: string
  busType: string
  availableSeats: number
  rating: number
  amenities: string[]
}

export interface SearchFilters {
  fromCity: string
  toCity: string
  date: string
  passengers?: number
  busType?: string
  minPrice?: number
  maxPrice?: number
  departureTime?: string
}

class BusDataService {
  private zai: any = null

  async initialize() {
    try {
      this.zai = await ZAI.create()
    } catch (error) {
      console.error('Failed to initialize ZAI:', error)
    }
  }

  async searchBuses(filters: SearchFilters): Promise<BusRoute[]> {
    try {
      // If ZAI is available, use it to search for real bus data
      if (this.zai) {
        const searchResult = await this.zai.functions.invoke("web_search", {
          query: `bus routes ${filters.fromCity} to ${filters.toCity} ${filters.date} price schedule timing`,
          num: 10
        })

        // Process search results and format as bus routes
        return this.processSearchResults(searchResult, filters)
      }

      // Fallback to mock data if ZAI is not available
      return this.getMockBusData(filters)
    } catch (error) {
      console.error('Error searching buses:', error)
      return this.getMockBusData(filters)
    }
  }

  private processSearchResults(searchResults: any[], filters: SearchFilters): BusRoute[] {
    // This would process real search results from RedBus/AbhiBus APIs
    // For now, return enhanced mock data based on search
    return this.getEnhancedMockData(filters)
  }

  private getMockBusData(filters: SearchFilters): BusRoute[] {
    const mockRoutes: BusRoute[] = [
      {
        id: '1',
        fromCity: filters.fromCity,
        toCity: filters.toCity,
        departureTime: '08:00',
        arrivalTime: '11:00',
        price: 599,
        operatorName: 'Express Travels',
        busType: 'Volvo AC',
        availableSeats: 45,
        rating: 4.5,
        amenities: ['WiFi', 'Charging Point', 'AC', 'Blanket', 'Water Bottle']
      },
      {
        id: '2',
        fromCity: filters.fromCity,
        toCity: filters.toCity,
        departureTime: '10:30',
        arrivalTime: '13:30',
        price: 499,
        operatorName: 'CityLink Bus',
        busType: 'Deluxe AC',
        availableSeats: 38,
        rating: 4.3,
        amenities: ['AC', 'Charging Point', 'Water Bottle']
      },
      {
        id: '3',
        fromCity: filters.fromCity,
        toCity: filters.toCity,
        departureTime: '14:00',
        arrivalTime: '17:00',
        price: 699,
        operatorName: 'Royal Cruiser',
        busType: 'Luxury AC',
        availableSeats: 32,
        rating: 4.7,
        amenities: ['WiFi', 'Charging Point', 'AC', 'Blanket', 'Water Bottle', 'Snacks']
      },
      {
        id: '4',
        fromCity: filters.fromCity,
        toCity: filters.toCity,
        departureTime: '16:30',
        arrivalTime: '19:30',
        price: 399,
        operatorName: 'VRL Travels',
        busType: 'Sleeper AC',
        availableSeats: 28,
        rating: 4.2,
        amenities: ['AC', 'Blanket', 'Water Bottle', 'Reading Light']
      },
      {
        id: '5',
        fromCity: filters.fromCity,
        toCity: filters.toCity,
        departureTime: '20:00',
        arrivalTime: '23:00',
        price: 799,
        operatorName: 'SRS Travels',
        busType: 'Semi-Sleeper AC',
        availableSeats: 42,
        rating: 4.4,
        amenities: ['AC', 'Charging Point', 'Water Bottle']
      }
    ]

    // Apply filters
    return mockRoutes.filter(route => {
      if (filters.minPrice && route.price < filters.minPrice) return false
      if (filters.maxPrice && route.price > filters.maxPrice) return false
      if (filters.busType && !route.busType.toLowerCase().includes(filters.busType.toLowerCase())) return false
      if (filters.departureTime) {
        const routeHour = parseInt(route.departureTime.split(':')[0])
        const filterHour = parseInt(filters.departureTime.split(':')[0])
        if (Math.abs(routeHour - filterHour) > 2) return false
      }
      return true
    })
  }

  private getEnhancedMockData(filters: SearchFilters): BusRoute[] {
    // Enhanced mock data with more realistic pricing and timing based on route
    const basePrice = this.calculateBasePrice(filters.fromCity, filters.toCity)
    
    return [
      {
        id: '1',
        fromCity: filters.fromCity,
        toCity: filters.toCity,
        departureTime: '06:00',
        arrivalTime: this.calculateArrivalTime('06:00', filters.fromCity, filters.toCity),
        price: Math.round(basePrice * 0.8),
        operatorName: 'Express Travels',
        busType: 'Volvo AC Multi-Axle',
        availableSeats: 45,
        rating: 4.5,
        amenities: ['WiFi', 'Charging Point', 'AC', 'Blanket', 'Water Bottle', 'Entertainment System']
      },
      {
        id: '2',
        fromCity: filters.fromCity,
        toCity: filters.toCity,
        departureTime: '08:30',
        arrivalTime: this.calculateArrivalTime('08:30', filters.fromCity, filters.toCity),
        price: basePrice,
        operatorName: 'VRL Travels',
        busType: 'Volvo AC',
        availableSeats: 41,
        rating: 4.2,
        amenities: ['WiFi', 'Charging Point', 'AC', 'Water Bottle']
      },
      {
        id: '3',
        fromCity: filters.fromCity,
        toCity: filters.toCity,
        departureTime: '11:00',
        arrivalTime: this.calculateArrivalTime('11:00', filters.fromCity, filters.toCity),
        price: Math.round(basePrice * 1.1),
        operatorName: 'Royal Cruiser',
        busType: 'Luxury AC',
        availableSeats: 32,
        rating: 4.7,
        amenities: ['WiFi', 'Charging Point', 'AC', 'Blanket', 'Water Bottle', 'Snacks', 'Meal']
      },
      {
        id: '4',
        fromCity: filters.fromCity,
        toCity: filters.toCity,
        departureTime: '14:30',
        arrivalTime: this.calculateArrivalTime('14:30', filters.fromCity, filters.toCity),
        price: Math.round(basePrice * 0.9),
        operatorName: 'SRS Travels',
        busType: 'Sleeper AC',
        availableSeats: 30,
        rating: 4.4,
        amenities: ['AC', 'Blanket', 'Water Bottle', 'Reading Light', 'Curtains']
      },
      {
        id: '5',
        fromCity: filters.fromCity,
        toCity: filters.toCity,
        departureTime: '18:00',
        arrivalTime: this.calculateArrivalTime('18:00', filters.fromCity, filters.toCity),
        price: Math.round(basePrice * 0.85),
        operatorName: 'CityLink Bus',
        busType: 'Deluxe Non-AC',
        availableSeats: 48,
        rating: 3.8,
        amenities: ['Charging Point', 'Water Bottle']
      },
      {
        id: '6',
        fromCity: filters.fromCity,
        toCity: filters.toCity,
        departureTime: '22:00',
        arrivalTime: this.calculateArrivalTime('22:00', filters.fromCity, filters.toCity),
        price: Math.round(basePrice * 0.75),
        operatorName: 'National Travels',
        busType: 'Sleeper Non-AC',
        availableSeats: 36,
        rating: 3.5,
        amenities: ['Blanket', 'Water Bottle']
      }
    ]
  }

  private calculateBasePrice(fromCity: string, toCity: string): number {
    // Realistic base pricing based on distance
    const cityPairs: { [key: string]: number } = {
      'Mumbai-Pune': 500,
      'Mumbai-Goa': 800,
      'Bangalore-Chennai': 700,
      'Delhi-Jaipur': 600,
      'Hyderabad-Bangalore': 900,
      'Delhi-Mumbai': 1200,
      'Bangalore-Mumbai': 1000,
      'Chennai-Bangalore': 700,
      'Pune-Mumbai': 500,
      'Goa-Mumbai': 800
    }

    const key = `${fromCity}-${toCity}`
    const reverseKey = `${toCity}-${fromCity}`
    
    return cityPairs[key] || cityPairs[reverseKey] || 600
  }

  private calculateArrivalTime(departureTime: string, fromCity: string, toCity: string): string {
    // Calculate realistic arrival times based on distance
    const [hours, minutes] = departureTime.split(':').map(Number)
    
    const baseDuration = this.calculateBasePrice(fromCity, toCity) / 3 // Rough estimate
    const durationHours = Math.floor(baseDuration / 60)
    const durationMinutes = baseDuration % 60
    
    let totalHours = hours + durationHours
    let totalMinutes = minutes + durationMinutes
    
    if (totalMinutes >= 60) {
      totalHours += Math.floor(totalMinutes / 60)
      totalMinutes = totalMinutes % 60
    }
    
    totalHours = totalHours % 24
    
    return `${totalHours.toString().padStart(2, '0')}:${totalMinutes.toString().padStart(2, '0')}`
  }

  async getRouteInfo(fromCity: string, toCity: string): Promise<any> {
    try {
      if (this.zai) {
        const searchResult = await this.zai.functions.invoke("web_search", {
          query: `distance travel time ${fromCity} to ${toCity} by road route information`,
          num: 5
        })
        return searchResult
      }
      return null
    } catch (error) {
      console.error('Error getting route info:', error)
      return null
    }
  }

  async getOperatorInfo(operatorName: string): Promise<any> {
    try {
      if (this.zai) {
        const searchResult = await this.zai.functions.invoke("web_search", {
          query: `${operatorName} bus operator reviews rating contact information`,
          num: 3
        })
        return searchResult
      }
      return null
    } catch (error) {
      console.error('Error getting operator info:', error)
      return null
    }
  }
}

export const busDataService = new BusDataService()
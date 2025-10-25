import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Find operator
    const operator = await db.operator.findUnique({
      where: { email }
    })

    if (!operator) {
      return NextResponse.json(
        { error: 'Invalid operator credentials' },
        { status: 401 }
      )
    }

    // Check if operator is active
    if (!operator.isActive) {
      return NextResponse.json(
        { error: 'Operator account is not active' },
        { status: 401 }
      )
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, operator.password)

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid operator credentials' },
        { status: 401 }
      )
    }
    
    // Remove sensitive data from response
    const { password: _, kycDocuments, ...operatorWithoutSensitive } = operator

    return NextResponse.json({
      message: 'Operator sign in successful',
      operator: operatorWithoutSensitive
    })

  } catch (error) {
    console.error('Operator signin error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
import { NextRequest, NextResponse } from 'next/server'
import { mockUsers, mockPassword } from '@/lib/mock-data'
import { LoginResponse } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { message: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Find user
    const user = mockUsers.find(u => u.email === email)

    if (!user || password !== mockPassword) {
      return NextResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Generate mock token (in production, use JWT)
    const token = `mock_token_${user.id}_${Date.now()}`

    const response: LoginResponse = {
      token,
      user
    }

    return NextResponse.json(response, { status: 200 })
  } catch (error) {
    console.error('Auth error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

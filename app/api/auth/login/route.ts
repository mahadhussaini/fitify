import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

// Mock user data - in a real app, this would be validated against a database
const mockUsers = [
  {
    id: '1',
    email: 'demo@fitify.com',
    password: 'demo123', // In a real app, this would be hashed
    name: 'Demo User',
    avatar: null,
    createdAt: '2024-01-01T00:00:00Z',
    preferences: {
      theme: 'system',
      units: 'metric',
      notifications: true,
      workoutReminders: true,
      fitnessLevel: 'intermediate',
      goals: ['lose-weight', 'build-muscle']
    },
    stats: {
      totalWorkouts: 15,
      currentStreak: 5,
      longestStreak: 12,
      totalTimeSpent: 750,
      achievementsUnlocked: 8,
      level: 3,
      experience: 250
    }
  }
]

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Find user (in a real app, you'd query the database)
    const user = mockUsers.find(u => u.email === email)

    if (!user || user.password !== password) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Create JWT token (in a real app, use a proper secret from environment variables)
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || 'demo-secret-key',
      { expiresIn: '7d' }
    )

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json({
      success: true,
      data: {
        user: userWithoutPassword,
        token
      },
      message: 'Login successful'
    })
  } catch (error) {
    console.error('Error during login:', error)
    return NextResponse.json(
      { success: false, error: 'Login failed' },
      { status: 500 }
    )
  }
}

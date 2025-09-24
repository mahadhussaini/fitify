import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

// Mock user storage - in a real app, this would be a database
let mockUsers = [
  {
    id: '1',
    email: 'demo@fitify.com',
    password: 'demo123',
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
    const { email, password, name } = body

    // Validate required fields
    if (!email || !password || !name) {
      return NextResponse.json(
        { success: false, error: 'Email, password, and name are required' },
        { status: 400 }
      )
    }

    // Validate password strength
    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 6 characters long' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === email)
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'User with this email already exists' },
        { status: 409 }
      )
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      email,
      password, // In a real app, this would be hashed with bcrypt
      name,
      avatar: null,
      createdAt: new Date().toISOString(),
      preferences: {
        theme: 'system',
        units: 'metric',
        notifications: true,
        workoutReminders: true,
        fitnessLevel: 'beginner',
        goals: []
      },
      stats: {
        totalWorkouts: 0,
        currentStreak: 0,
        longestStreak: 0,
        totalTimeSpent: 0,
        achievementsUnlocked: 0,
        level: 1,
        experience: 0
      }
    }

    // Add to mock storage (in a real app, this would be saved to database)
    mockUsers.push(newUser)

    // Create JWT token
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      process.env.JWT_SECRET || 'demo-secret-key',
      { expiresIn: '7d' }
    )

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser

    return NextResponse.json({
      success: true,
      data: {
        user: userWithoutPassword,
        token
      },
      message: 'Registration successful'
    }, { status: 201 })
  } catch (error) {
    console.error('Error during registration:', error)
    return NextResponse.json(
      { success: false, error: 'Registration failed' },
      { status: 500 }
    )
  }
}

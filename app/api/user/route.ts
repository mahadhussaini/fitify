import { NextRequest, NextResponse } from 'next/server'

// Mock user data - in a real app, this would come from a database
const mockUser = {
  id: '1',
  email: 'demo@fitify.com',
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

// GET /api/user - Get current user profile
export async function GET(request: NextRequest) {
  try {
    // In a real app, you'd get the user ID from authentication
    // For demo purposes, we return the mock user
    return NextResponse.json({
      success: true,
      data: mockUser
    })
  } catch (error) {
    console.error('Error fetching user:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch user profile' },
      { status: 500 }
    )
  }
}

// PUT /api/user - Update user profile
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, preferences, stats } = body

    // Update user data (in a real app, this would be persisted)
    if (name) {
      mockUser.name = name
    }

    if (preferences) {
      mockUser.preferences = { ...mockUser.preferences, ...preferences }
    }

    if (stats) {
      mockUser.stats = { ...mockUser.stats, ...stats }
    }

    return NextResponse.json({
      success: true,
      data: mockUser,
      message: 'Profile updated successfully'
    })
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update user profile' },
      { status: 500 }
    )
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { sampleSessions } from '@/data/workouts'
import { WorkoutSession } from '@/types'

// GET /api/sessions - Get workout sessions
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const workoutId = searchParams.get('workoutId')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const limit = searchParams.get('limit')

    let filteredSessions = sampleSessions

    // Filter by workout
    if (workoutId) {
      filteredSessions = filteredSessions.filter(session => session.workoutId === workoutId)
    }

    // Filter by date range
    if (startDate) {
      filteredSessions = filteredSessions.filter(session =>
        session.startTime && new Date(session.startTime) >= new Date(startDate)
      )
    }
    if (endDate) {
      filteredSessions = filteredSessions.filter(session =>
        session.startTime && new Date(session.startTime) <= new Date(endDate)
      )
    }

    // Sort by start time (newest first)
    filteredSessions.sort((a, b) => {
      if (!a.startTime || !b.startTime) return 0
      return new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
    })

    // Apply limit
    if (limit) {
      filteredSessions = filteredSessions.slice(0, parseInt(limit))
    }

    return NextResponse.json({
      success: true,
      data: filteredSessions,
      total: filteredSessions.length
    })
  } catch (error) {
    console.error('Error fetching sessions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch workout sessions' },
      { status: 500 }
    )
  }
}

// POST /api/sessions - Create a new workout session
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { workoutId, startTime, completedExercises, totalDuration, notes, rating } = body

    // Validate required fields
    if (!workoutId || !startTime) {
      return NextResponse.json(
        { success: false, error: 'Workout ID and start time are required' },
        { status: 400 }
      )
    }

    const workout = sampleSessions.find(s => s.workoutId === workoutId)?.workout

    if (!workout) {
      return NextResponse.json(
        { success: false, error: 'Workout not found' },
        { status: 404 }
      )
    }

    // Create new session
    const newSession: WorkoutSession = {
      id: Date.now().toString(),
      workoutId,
      workout,
      userId: '1', // In a real app, this would come from authentication
      startTime,
      endTime: totalDuration ? new Date(Date.now() + totalDuration * 60000).toISOString() : undefined,
      completedExercises: completedExercises || [],
      totalDuration,
      notes,
      rating
    }

    // Add to sample data (in a real app, this would be persisted)
    sampleSessions.push(newSession)

    return NextResponse.json({
      success: true,
      data: newSession,
      message: 'Workout session created successfully'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating workout session:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create workout session' },
      { status: 500 }
    )
  }
}

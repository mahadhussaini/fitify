import { NextRequest, NextResponse } from 'next/server'
import { sampleSchedules, sampleSessions } from '@/data/workouts'
import { Schedule, WorkoutSession } from '@/types'

// GET /api/schedules - Get user schedules
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') // 'upcoming', 'completed', 'all'
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    let filteredSchedules = sampleSchedules

    // Filter by status
    if (status) {
      if (status === 'upcoming') {
        filteredSchedules = filteredSchedules.filter(schedule =>
          !schedule.completed && new Date(schedule.scheduledDate) >= new Date()
        )
      } else if (status === 'completed') {
        filteredSchedules = filteredSchedules.filter(schedule => schedule.completed)
      }
    }

    // Filter by date range
    if (startDate) {
      filteredSchedules = filteredSchedules.filter(schedule =>
        new Date(schedule.scheduledDate) >= new Date(startDate)
      )
    }
    if (endDate) {
      filteredSchedules = filteredSchedules.filter(schedule =>
        new Date(schedule.scheduledDate) <= new Date(endDate)
      )
    }

    // Sort by date
    filteredSchedules.sort((a, b) =>
      new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime()
    )

    return NextResponse.json({
      success: true,
      data: filteredSchedules,
      total: filteredSchedules.length
    })
  } catch (error) {
    console.error('Error fetching schedules:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch schedules' },
      { status: 500 }
    )
  }
}

// POST /api/schedules - Create a new schedule
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { workoutId, scheduledDate, scheduledTime, remindMe, notes } = body

    // Validate required fields
    if (!workoutId || !scheduledDate || !scheduledTime) {
      return NextResponse.json(
        { success: false, error: 'Workout ID, date, and time are required' },
        { status: 400 }
      )
    }

    const workout = sampleSchedules.find(s => s.workoutId === workoutId)?.workout

    if (!workout) {
      return NextResponse.json(
        { success: false, error: 'Workout not found' },
        { status: 404 }
      )
    }

    // Create new schedule
    const newSchedule: Schedule = {
      id: Date.now().toString(),
      userId: '1', // In a real app, this would come from authentication
      workoutId,
      workout,
      scheduledDate,
      scheduledTime,
      completed: false,
      remindMe: remindMe || false,
      notes
    }

    // Add to sample data (in a real app, this would be persisted)
    sampleSchedules.push(newSchedule)

    return NextResponse.json({
      success: true,
      data: newSchedule,
      message: 'Schedule created successfully'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating schedule:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create schedule' },
      { status: 500 }
    )
  }
}

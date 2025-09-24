import { NextRequest, NextResponse } from 'next/server'
import { sampleWorkouts } from '@/data/workouts'
import { Workout } from '@/types'

// GET /api/workouts - Get all workouts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const difficulty = searchParams.get('difficulty')
    const search = searchParams.get('search')

    let filteredWorkouts = sampleWorkouts

    // Filter by category
    if (category && category !== 'all') {
      filteredWorkouts = filteredWorkouts.filter(workout => workout.category === category)
    }

    // Filter by difficulty
    if (difficulty && difficulty !== 'all') {
      filteredWorkouts = filteredWorkouts.filter(workout => workout.difficulty === difficulty)
    }

    // Search by name or description
    if (search) {
      filteredWorkouts = filteredWorkouts.filter(workout =>
        workout.name.toLowerCase().includes(search.toLowerCase()) ||
        workout.description.toLowerCase().includes(search.toLowerCase())
      )
    }

    return NextResponse.json({
      success: true,
      data: filteredWorkouts,
      total: filteredWorkouts.length
    })
  } catch (error) {
    console.error('Error fetching workouts:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch workouts' },
      { status: 500 }
    )
  }
}

// POST /api/workouts - Create a new workout
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, exercises, category, difficulty } = body

    // Validate required fields
    if (!name || !exercises || exercises.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Name and exercises are required' },
        { status: 400 }
      )
    }

    // Create new workout (in a real app, this would be saved to a database)
    const newWorkout: Workout = {
      id: Date.now().toString(),
      name,
      description: description || '',
      exercises,
      estimatedDuration: exercises.reduce((total: number, ex: any) =>
        total + (ex.duration || ex.reps * 0.5), 0
      ),
      difficulty: difficulty || 'intermediate',
      category: category || 'strength',
      isCustom: true,
      createdAt: new Date().toISOString()
    }

    // Add to sample data (in a real app, this would be persisted)
    sampleWorkouts.push(newWorkout)

    return NextResponse.json({
      success: true,
      data: newWorkout,
      message: 'Workout created successfully'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating workout:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create workout' },
      { status: 500 }
    )
  }
}

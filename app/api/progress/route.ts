import { NextRequest, NextResponse } from 'next/server'
import { sampleProgressEntries } from '@/data/progress'
import { ProgressEntry } from '@/types'

// GET /api/progress - Get progress entries
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const exerciseId = searchParams.get('exerciseId')
    const bodyPart = searchParams.get('bodyPart')

    let filteredEntries = sampleProgressEntries

    // Filter by type
    if (type) {
      filteredEntries = filteredEntries.filter(entry => entry.type === type)
    }

    // Filter by date range
    if (startDate) {
      filteredEntries = filteredEntries.filter(entry =>
        new Date(entry.date) >= new Date(startDate)
      )
    }
    if (endDate) {
      filteredEntries = filteredEntries.filter(entry =>
        new Date(entry.date) <= new Date(endDate)
      )
    }

    // Filter by exercise
    if (exerciseId) {
      filteredEntries = filteredEntries.filter(entry => entry.exerciseId === exerciseId)
    }

    // Filter by body part
    if (bodyPart) {
      filteredEntries = filteredEntries.filter(entry => entry.bodyPart === bodyPart)
    }

    // Sort by date (newest first)
    filteredEntries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    return NextResponse.json({
      success: true,
      data: filteredEntries,
      total: filteredEntries.length
    })
  } catch (error) {
    console.error('Error fetching progress:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch progress data' },
      { status: 500 }
    )
  }
}

// POST /api/progress - Create a new progress entry
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, value, unit, date, exerciseId, bodyPart, notes } = body

    // Validate required fields
    if (!type || value === undefined || !unit || !date) {
      return NextResponse.json(
        { success: false, error: 'Type, value, unit, and date are required' },
        { status: 400 }
      )
    }

    // Validate type-specific requirements
    if (type === 'exercise-performance' && !exerciseId) {
      return NextResponse.json(
        { success: false, error: 'Exercise ID is required for exercise performance entries' },
        { status: 400 }
      )
    }

    if (type === 'body-measurement' && !bodyPart) {
      return NextResponse.json(
        { success: false, error: 'Body part is required for body measurement entries' },
        { status: 400 }
      )
    }

    // Create new progress entry
    const newEntry: ProgressEntry = {
      id: Date.now().toString(),
      userId: '1', // In a real app, this would come from authentication
      date,
      type,
      value: parseFloat(value),
      unit,
      exerciseId,
      bodyPart,
      notes
    }

    // Add to sample data (in a real app, this would be persisted)
    sampleProgressEntries.push(newEntry)

    return NextResponse.json({
      success: true,
      data: newEntry,
      message: 'Progress entry created successfully'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating progress entry:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create progress entry' },
      { status: 500 }
    )
  }
}

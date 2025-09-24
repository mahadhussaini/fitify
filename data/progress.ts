import { ProgressEntry } from '@/types'

export const sampleProgressEntries: ProgressEntry[] = [
  // Weight entries
  {
    id: '1',
    userId: '1',
    date: '2024-01-01',
    type: 'weight',
    value: 180,
    unit: 'lbs',
    notes: 'Starting weight'
  },
  {
    id: '2',
    userId: '1',
    date: '2024-01-08',
    type: 'weight',
    value: 178,
    unit: 'lbs',
    notes: 'Lost 2 lbs this week'
  },
  {
    id: '3',
    userId: '1',
    date: '2024-01-15',
    type: 'weight',
    value: 176,
    unit: 'lbs',
    notes: 'Consistent progress'
  },
  {
    id: '4',
    userId: '1',
    date: '2024-01-22',
    type: 'weight',
    value: 175,
    unit: 'lbs',
    notes: 'New low!'
  },

  // Body measurements
  {
    id: '5',
    userId: '1',
    date: '2024-01-01',
    type: 'body-measurement',
    value: 34,
    unit: 'inches',
    bodyPart: 'waist',
    notes: 'Starting measurement'
  },
  {
    id: '6',
    userId: '1',
    date: '2024-01-01',
    type: 'body-measurement',
    value: 16.5,
    unit: 'inches',
    bodyPart: 'bicep',
    notes: 'Right arm'
  },
  {
    id: '7',
    userId: '1',
    date: '2024-01-15',
    type: 'body-measurement',
    value: 33,
    unit: 'inches',
    bodyPart: 'waist',
    notes: '1 inch lost!'
  },
  {
    id: '8',
    userId: '1',
    date: '2024-01-15',
    type: 'body-measurement',
    value: 17,
    unit: 'inches',
    bodyPart: 'bicep',
    notes: 'Gaining strength'
  },

  // Exercise performance
  {
    id: '9',
    userId: '1',
    date: '2024-01-05',
    type: 'exercise-performance',
    value: 185,
    unit: 'lbs',
    exerciseId: '3', // Bench Press
    notes: 'Personal record!'
  },
  {
    id: '10',
    userId: '1',
    date: '2024-01-12',
    type: 'exercise-performance',
    value: 195,
    unit: 'lbs',
    exerciseId: '3',
    notes: 'Improved by 10 lbs'
  },
  {
    id: '11',
    userId: '1',
    date: '2024-01-19',
    type: 'exercise-performance',
    value: 200,
    unit: 'lbs',
    exerciseId: '3',
    notes: 'Another PR!'
  }
]

export const bodyMeasurementParts = [
  { id: 'waist', name: 'Waist', unit: 'inches' },
  { id: 'chest', name: 'Chest', unit: 'inches' },
  { id: 'bicep', name: 'Bicep', unit: 'inches' },
  { id: 'thigh', name: 'Thigh', unit: 'inches' },
  { id: 'neck', name: 'Neck', unit: 'inches' },
  { id: 'hips', name: 'Hips', unit: 'inches' },
  { id: 'calf', name: 'Calf', unit: 'inches' }
]

export const progressStats = {
  totalEntries: 11,
  weightChange: -5, // lbs
  bodyFatChange: -2.5, // percentage
  strengthGains: 15, // lbs average
  consistencyScore: 85, // percentage
  longestStreak: 12, // days
  totalWorkouts: 18
}

export const getProgressDataForChart = (type: 'weight' | 'body-measurement' | 'exercise-performance', exerciseId?: string, bodyPart?: string) => {
  return sampleProgressEntries
    .filter(entry => {
      if (entry.type !== type) return false
      if (exerciseId && entry.exerciseId !== exerciseId) return false
      if (bodyPart && entry.bodyPart !== bodyPart) return false
      return true
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(entry => ({
      date: entry.date,
      value: entry.value,
      notes: entry.notes
    }))
}

export const getLatestMeasurements = () => {
  const measurements = new Map()

  // Get latest measurement for each body part
  sampleProgressEntries
    .filter(entry => entry.type === 'body-measurement')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .forEach(entry => {
      if (!measurements.has(entry.bodyPart)) {
        measurements.set(entry.bodyPart, entry)
      }
    })

  return Array.from(measurements.values())
}

export const getLatestWeight = () => {
  const weightEntries = sampleProgressEntries
    .filter(entry => entry.type === 'weight')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return weightEntries[0] || null
}

export const calculateProgress = (startDate: string, endDate: string) => {
  const startEntries = sampleProgressEntries.filter(entry =>
    entry.date >= startDate && entry.date <= endDate && entry.type === 'weight'
  )

  if (startEntries.length < 2) return null

  const startWeight = startEntries[0].value
  const endWeight = startEntries[startEntries.length - 1].value

  return {
    weightLoss: startWeight - endWeight,
    percentage: ((startWeight - endWeight) / startWeight) * 100,
    days: Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))
  }
}

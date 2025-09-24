export interface WorkoutProgram {
  id: string
  name: string
  description: string
  category: 'strength' | 'cardio' | 'mixed' | 'specialty'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration: number // weeks
  sessionsPerWeek: number
  estimatedTimePerSession: number // minutes
  targetGoals: string[]
  prerequisites?: string[]
  equipment: string[]
  imageUrl?: string
  weeks: ProgramWeek[]
  featured?: boolean
  popular?: boolean
}

export interface ProgramWeek {
  weekNumber: number
  focus: string
  sessions: ProgramSession[]
}

export interface ProgramSession {
  day: number
  name: string
  type: 'strength' | 'cardio' | 'mixed' | 'rest' | 'active_recovery'
  duration: number // minutes
  exercises?: ProgramExercise[]
  description?: string
}

export interface ProgramExercise {
  exerciseId: string
  name: string
  sets: number
  reps?: number
  duration?: number
  restTime: number
  notes?: string
}

export const workoutPrograms: WorkoutProgram[] = [
  {
    id: 'beginner-strength',
    name: 'Beginner Strength Foundation',
    description: 'Build a solid foundation with basic compound movements and progressive overload.',
    category: 'strength',
    difficulty: 'beginner',
    duration: 8,
    sessionsPerWeek: 3,
    estimatedTimePerSession: 45,
    targetGoals: ['Build muscle', 'Increase strength', 'Learn proper form'],
    prerequisites: ['None - perfect for beginners'],
    equipment: ['Dumbbells', 'Barbell', 'Bench'],
    featured: true,
    popular: true,
    weeks: [
      {
        weekNumber: 1,
        focus: 'Learning the basics',
        sessions: [
          {
            day: 1,
            name: 'Full Body A',
            type: 'strength',
            duration: 45,
            exercises: [
              { exerciseId: '1', name: 'Push-ups', sets: 3, reps: 8, restTime: 60 },
              { exerciseId: '2', name: 'Squats', sets: 3, reps: 10, restTime: 90 },
              { exerciseId: '3', name: 'Bench Press', sets: 3, reps: 8, restTime: 120 }
            ]
          },
          {
            day: 3,
            name: 'Full Body B',
            type: 'strength',
            duration: 45,
            exercises: [
              { exerciseId: '4', name: 'Deadlift', sets: 3, reps: 6, restTime: 120 },
              { exerciseId: '5', name: 'Shoulder Press', sets: 3, reps: 8, restTime: 90 },
              { exerciseId: '1', name: 'Push-ups', sets: 3, reps: 10, restTime: 60 }
            ]
          },
          {
            day: 5,
            name: 'Full Body C',
            type: 'strength',
            duration: 45,
            exercises: [
              { exerciseId: '2', name: 'Squats', sets: 3, reps: 12, restTime: 90 },
              { exerciseId: '3', name: 'Bench Press', sets: 3, reps: 10, restTime: 120 },
              { exerciseId: '5', name: 'Shoulder Press', sets: 3, reps: 10, restTime: 90 }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'hiit-challenge',
    name: '30-Day HIIT Challenge',
    description: 'Torch calories and build endurance with high-intensity interval training.',
    category: 'cardio',
    difficulty: 'intermediate',
    duration: 4,
    sessionsPerWeek: 5,
    estimatedTimePerSession: 30,
    targetGoals: ['Weight loss', 'Cardiovascular fitness', 'Calorie burn'],
    prerequisites: ['Basic fitness level'],
    equipment: ['None required'],
    featured: true,
    popular: true,
    weeks: [
      {
        weekNumber: 1,
        focus: 'Building intensity',
        sessions: [
          {
            day: 1,
            name: 'HIIT Session 1',
            type: 'cardio',
            duration: 30,
            description: 'Alternating high-intensity bursts with recovery periods'
          },
          {
            day: 2,
            name: 'Active Recovery',
            type: 'active_recovery',
            duration: 20,
            description: 'Light cardio and mobility work'
          }
        ]
      }
    ]
  },
  {
    id: 'marathon-training',
    name: 'Marathon Training Program',
    description: 'Prepare for your first marathon with structured training and progressive mileage.',
    category: 'specialty',
    difficulty: 'intermediate',
    duration: 16,
    sessionsPerWeek: 4,
    estimatedTimePerSession: 60,
    targetGoals: ['Complete marathon', 'Build endurance', 'Mental resilience'],
    prerequisites: ['Can run 5K continuously'],
    equipment: ['Running shoes', 'GPS watch'],
    featured: true,
    weeks: [
      {
        weekNumber: 1,
        focus: 'Base building',
        sessions: [
          {
            day: 1,
            name: 'Easy Run',
            type: 'cardio',
            duration: 30,
            description: 'Easy pace running to build aerobic base'
          },
          {
            day: 3,
            name: 'Tempo Run',
            type: 'cardio',
            duration: 25,
            description: 'Sustained pace at marathon goal speed'
          },
          {
            day: 5,
            name: 'Long Run',
            type: 'cardio',
            duration: 45,
            description: 'Build endurance with longer, slower runs'
          }
        ]
      }
    ]
  },
  {
    id: 'strength-powerlifting',
    name: 'Powerlifting Program',
    description: 'Maximize strength gains in the three powerlifts: squat, bench press, and deadlift.',
    category: 'strength',
    difficulty: 'advanced',
    duration: 12,
    sessionsPerWeek: 3,
    estimatedTimePerSession: 90,
    targetGoals: ['Max strength', 'Powerlifting competition', 'Technique perfection'],
    prerequisites: ['1+ years lifting experience', 'Can squat 1.5x bodyweight'],
    equipment: ['Barbell', 'Power rack', 'Plates', 'Bench'],
    weeks: [
      {
        weekNumber: 1,
        focus: 'Technique and volume',
        sessions: [
          {
            day: 1,
            name: 'Squat Focus',
            type: 'strength',
            duration: 90,
            exercises: [
              { exerciseId: '2', name: 'Squats', sets: 5, reps: 5, restTime: 180, notes: 'Work up to heavy sets' },
              { exerciseId: '2', name: 'Pause Squats', sets: 3, reps: 3, restTime: 120, notes: '2-second pause at bottom' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'yoga-flow',
    name: 'Daily Yoga Flow',
    description: 'Improve flexibility, reduce stress, and build mindfulness with daily yoga practice.',
    category: 'specialty',
    difficulty: 'beginner',
    duration: 4,
    sessionsPerWeek: 7,
    estimatedTimePerSession: 20,
    targetGoals: ['Flexibility', 'Stress relief', 'Mindfulness', 'Balance'],
    prerequisites: ['None'],
    equipment: ['Yoga mat'],
    popular: true,
    weeks: [
      {
        weekNumber: 1,
        focus: 'Foundation building',
        sessions: [
          {
            day: 1,
            name: 'Morning Flow',
            type: 'mixed',
            duration: 20,
            description: 'Gentle flow to start your day'
          },
          {
            day: 2,
            name: 'Strength Flow',
            type: 'mixed',
            duration: 25,
            description: 'Build strength while improving flexibility'
          }
        ]
      }
    ]
  },
  {
    id: 'bodyweight-mastery',
    name: 'Bodyweight Mastery',
    description: 'Master calisthenics and bodyweight exercises for functional strength.',
    category: 'strength',
    difficulty: 'intermediate',
    duration: 10,
    sessionsPerWeek: 4,
    estimatedTimePerSession: 50,
    targetGoals: ['Bodyweight strength', 'Functional fitness', 'No gym required'],
    prerequisites: ['Can do 10 push-ups and 20 bodyweight squats'],
    equipment: ['None required'],
    weeks: [
      {
        weekNumber: 1,
        focus: 'Foundation movements',
        sessions: [
          {
            day: 1,
            name: 'Upper Body Push',
            type: 'strength',
            duration: 45,
            exercises: [
              { exerciseId: '1', name: 'Push-ups', sets: 4, reps: 12, restTime: 60 },
              { exerciseId: '1', name: 'Diamond Push-ups', sets: 3, reps: 8, restTime: 90 }
            ]
          }
        ]
      }
    ]
  }
]

export const getFeaturedPrograms = () => {
  return workoutPrograms.filter(program => program.featured)
}

export const getProgramsByCategory = (category: WorkoutProgram['category']) => {
  return workoutPrograms.filter(program => program.category === category)
}

export const getProgramsByDifficulty = (difficulty: WorkoutProgram['difficulty']) => {
  return workoutPrograms.filter(program => program.difficulty === difficulty)
}

export const getPopularPrograms = () => {
  return workoutPrograms.filter(program => program.popular)
}

export const getProgramById = (id: string) => {
  return workoutPrograms.find(program => program.id === id)
}

export const programCategories = [
  { id: 'strength', name: 'Strength Training', icon: '💪' },
  { id: 'cardio', name: 'Cardio & HIIT', icon: '❤️' },
  { id: 'mixed', name: 'Mixed Training', icon: '🏃‍♀️' },
  { id: 'specialty', name: 'Specialty Programs', icon: '🎯' }
]

export const programDifficulties = [
  { id: 'beginner', name: 'Beginner', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  { id: 'intermediate', name: 'Intermediate', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
  { id: 'advanced', name: 'Advanced', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' }
]

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: string
  preferences: UserPreferences
  stats: UserStats
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  units: 'metric' | 'imperial'
  notifications: boolean
  workoutReminders: boolean
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced'
  goals: string[]
}

export interface UserStats {
  totalWorkouts: number
  currentStreak: number
  longestStreak: number
  totalTimeSpent: number // in minutes
  achievementsUnlocked: number
  level: number
  experience: number
}

export interface Exercise {
  id: string
  name: string
  description: string
  category: ExerciseCategory
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  muscleGroups: MuscleGroup[]
  equipment: Equipment[]
  instructions: string[]
  imageUrl?: string
  videoUrl?: string
  duration?: number // in seconds for timed exercises
  reps?: number
  sets?: number
}

export type ExerciseCategory = 
  | 'strength'
  | 'cardio'
  | 'flexibility'
  | 'yoga'
  | 'pilates'
  | 'hiit'
  | 'crossfit'
  | 'bodyweight'
  | 'stretching'

export type MuscleGroup = 
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'arms'
  | 'legs'
  | 'core'
  | 'glutes'
  | 'calves'
  | 'full-body'

export type Equipment = 
  | 'none'
  | 'dumbbells'
  | 'barbell'
  | 'resistance-bands'
  | 'kettlebell'
  | 'pull-up-bar'
  | 'bench'
  | 'medicine-ball'
  | 'yoga-mat'

export interface Workout {
  id: string
  name: string
  description: string
  exercises: WorkoutExercise[]
  estimatedDuration: number // in minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  category: ExerciseCategory
  isCustom: boolean
  createdBy?: string
  createdAt: string
}

export interface WorkoutExercise {
  exerciseId: string
  exercise: Exercise
  sets: number
  reps?: number
  duration?: number // in seconds
  restTime: number // in seconds
  weight?: number
  notes?: string
}

export interface WorkoutSession {
  id: string
  workoutId: string
  workout: Workout
  userId: string
  startTime: string
  endTime?: string
  completedExercises: CompletedExercise[]
  totalDuration?: number // in minutes
  notes?: string
  rating?: number // 1-5 stars
}

export interface CompletedExercise {
  exerciseId: string
  sets: CompletedSet[]
  notes?: string
}

export interface CompletedSet {
  reps?: number
  weight?: number
  duration?: number // in seconds
  completed: boolean
}

export interface ProgressEntry {
  id: string
  userId: string
  date: string
  type: 'weight' | 'body-measurement' | 'exercise-performance'
  value: number
  unit: string
  exerciseId?: string // for exercise-specific progress
  bodyPart?: string // for body measurements
  notes?: string
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  category: 'workout' | 'streak' | 'progress' | 'social'
  requirement: number
  xpReward: number
  unlockedAt?: string
}

export interface Schedule {
  id: string
  userId: string
  workoutId: string
  workout: Workout
  scheduledDate: string
  scheduledTime: string
  completed: boolean
  remindMe: boolean
  notes?: string
}

export interface DailyGoal {
  id: string
  userId: string
  date: string
  type: 'workout' | 'duration' | 'calories' | 'steps'
  target: number
  current: number
  completed: boolean
  unit: string
}

export interface Notification {
  id: string
  userId: string
  type: 'reminder' | 'achievement' | 'social' | 'system'
  title: string
  message: string
  read: boolean
  createdAt: string
  actionUrl?: string
}

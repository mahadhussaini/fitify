import { Workout, Schedule, WorkoutSession } from '@/types'

export const sampleWorkouts: Workout[] = [
  {
    id: '1',
    name: 'Upper Body Strength',
    description: 'Build strength in your chest, shoulders, and arms with this comprehensive upper body workout.',
    exercises: [
      {
        exerciseId: '3',
        exercise: {
          id: '3',
          name: 'Bench Press',
          description: 'Classic upper body exercise for building chest strength.',
          category: 'strength',
          difficulty: 'intermediate',
          muscleGroups: ['chest', 'shoulders', 'arms'],
          equipment: ['barbell', 'bench'],
          instructions: [
            'Lie on bench with feet flat on floor',
            'Grip barbell with hands wider than shoulder-width',
            'Lower bar to chest with control',
            'Press bar up until arms are fully extended'
          ],
          reps: 8,
          sets: 4,
          imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        sets: 4,
        reps: 8,
        restTime: 120
      },
      {
        exerciseId: '5',
        exercise: {
          id: '5',
          name: 'Dumbbell Shoulder Press',
          description: 'Build shoulder strength and stability with this overhead press.',
          category: 'strength',
          difficulty: 'intermediate',
          muscleGroups: ['shoulders', 'arms'],
          equipment: ['dumbbells'],
          instructions: [
            'Sit or stand with dumbbells at shoulder height',
            'Press weights overhead until arms are fully extended',
            'Lower weights back to shoulder height with control',
            'Keep core engaged throughout movement'
          ],
          reps: 10,
          sets: 3,
          imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
          },
        sets: 3,
        reps: 10,
        restTime: 90
      }
    ],
    estimatedDuration: 45,
    difficulty: 'intermediate',
    category: 'strength',
    isCustom: false,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'HIIT Cardio Blast',
    description: 'High-intensity interval training to boost your cardiovascular fitness and burn calories.',
    exercises: [
      {
        exerciseId: '6',
        exercise: {
          id: '6',
          name: 'Burpees',
          description: 'High-intensity full-body cardio exercise combining squat, plank, and jump.',
          category: 'cardio',
          difficulty: 'intermediate',
          muscleGroups: ['full-body'],
          equipment: ['none'],
          instructions: [
            'Start standing with feet shoulder-width apart',
            'Squat down and place hands on floor',
            'Jump feet back to plank position',
            'Do a push-up, then jump feet forward',
            'Jump up explosively with arms overhead'
          ],
          duration: 60,
          reps: 10,
          sets: 3,
          imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        sets: 3,
        reps: 10,
        duration: 60,
        restTime: 30
      },
      {
        exerciseId: '11',
        exercise: {
          id: '11',
          name: 'High Knees',
          description: 'High-intensity cardio exercise that elevates heart rate quickly.',
          category: 'hiit',
          difficulty: 'intermediate',
          muscleGroups: ['legs', 'core'],
          equipment: ['none'],
          instructions: [
            'Stand with feet hip-width apart',
            'Run in place, bringing knees high toward chest',
            'Pump arms as if running',
            'Maintain quick, controlled movements'
          ],
          duration: 30,
          imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        sets: 4,
        duration: 30,
        restTime: 15
      }
    ],
    estimatedDuration: 25,
    difficulty: 'intermediate',
    category: 'hiit',
    isCustom: false,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Lower Body Power',
    description: 'Build powerful legs and glutes with compound movements.',
    exercises: [
      {
        exerciseId: '4',
        exercise: {
          id: '4',
          name: 'Deadlift',
          description: 'Full-body compound movement for building posterior chain strength.',
          category: 'strength',
          difficulty: 'advanced',
          muscleGroups: ['back', 'legs', 'glutes'],
          equipment: ['barbell'],
          instructions: [
            'Stand with feet hip-width apart, barbell over mid-foot',
            'Bend at hips and knees to grip barbell',
            'Keep back straight, chest up',
            'Drive through heels to stand up straight'
          ],
          reps: 5,
          sets: 5,
          imageUrl: 'https://images.unsplash.com/photo-1584464491033-06628eq2PjcM?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        sets: 5,
        reps: 5,
        restTime: 180
      },
      {
        exerciseId: '2',
        exercise: {
          id: '2',
          name: 'Squats',
          description: 'Fundamental lower body exercise targeting quads, glutes, and hamstrings.',
          category: 'strength',
          difficulty: 'beginner',
          muscleGroups: ['legs', 'glutes'],
          equipment: ['none'],
          instructions: [
            'Stand with feet shoulder-width apart',
            'Lower your body as if sitting back into a chair',
            'Keep your chest up and knees tracking over your toes',
            'Push through your heels to return to standing position'
          ],
          reps: 12,
          sets: 3,
          imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        sets: 3,
        reps: 12,
        restTime: 90
      }
    ],
    estimatedDuration: 60,
    difficulty: 'advanced',
    category: 'strength',
    isCustom: false,
    createdAt: '2024-01-01T00:00:00Z'
  }
]

export const sampleSchedules: Schedule[] = [
  {
    id: '1',
    userId: '1',
    workoutId: '1',
    workout: sampleWorkouts[0],
    scheduledDate: '2024-01-15',
    scheduledTime: '19:00',
    completed: false,
    remindMe: true,
    notes: 'Focus on form, increase weight if possible'
  },
  {
    id: '2',
    userId: '1',
    workoutId: '2',
    workout: sampleWorkouts[1],
    scheduledDate: '2024-01-16',
    scheduledTime: '07:00',
    completed: false,
    remindMe: true,
    notes: 'Morning cardio session'
  },
  {
    id: '3',
    userId: '1',
    workoutId: '3',
    workout: sampleWorkouts[2],
    scheduledDate: '2024-01-14',
    scheduledTime: '18:30',
    completed: true,
    remindMe: false
  }
]

export const sampleSessions: WorkoutSession[] = [
  {
    id: '1',
    workoutId: '3',
    workout: sampleWorkouts[2],
    userId: '1',
    startTime: '2024-01-14T18:30:00Z',
    endTime: '2024-01-14T19:35:00Z',
    completedExercises: [
      {
        exerciseId: '4',
        sets: [
          { reps: 5, weight: 185, completed: true },
          { reps: 5, weight: 185, completed: true },
          { reps: 5, weight: 185, completed: true },
          { reps: 4, weight: 185, completed: true },
          { reps: 3, weight: 185, completed: true }
        ]
      },
      {
        exerciseId: '2',
        sets: [
          { reps: 12, completed: true },
          { reps: 12, completed: true },
          { reps: 10, completed: true }
        ]
      }
    ],
    totalDuration: 65,
    notes: 'Great session, felt strong throughout',
    rating: 5
  }
]

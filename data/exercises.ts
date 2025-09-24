import { Exercise, ExerciseCategory, MuscleGroup, Equipment } from '@/types'

export const exercises: Exercise[] = [
  // Strength Exercises
  {
    id: '1',
    name: 'Push-ups',
    description: 'A classic bodyweight exercise that targets chest, shoulders, and triceps.',
    category: 'strength',
    difficulty: 'beginner',
    muscleGroups: ['chest', 'shoulders', 'arms'],
    equipment: ['none'],
    instructions: [
      'Start in a plank position with hands shoulder-width apart',
      'Lower your body until your chest nearly touches the floor',
      'Push yourself back up to the starting position',
      'Keep your core tight throughout the movement'
    ],
    duration: 30,
    reps: 15,
    sets: 3,
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=IODxDxX7oi4'
  },
  {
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
    duration: 45,
    reps: 12,
    sets: 3,
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=Dy28eq2PjcM'
  },
  {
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
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg'
  },
  {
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
    imageUrl: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=xtma2ga1znk'
  },
  {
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
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=qEwKCR5JCog'
  },

  // Cardio Exercises
  {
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
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=auBLPXO8Fww'
  },
  {
    id: '7',
    name: 'Jumping Jacks',
    description: 'Classic cardio exercise for warming up and increasing heart rate.',
    category: 'cardio',
    difficulty: 'beginner',
    muscleGroups: ['full-body'],
    equipment: ['none'],
    instructions: [
      'Start standing with feet together, arms at sides',
      'Jump feet out while raising arms overhead',
      'Jump feet back together while lowering arms',
      'Maintain steady rhythm throughout'
    ],
    duration: 300,
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=c4DAnQ6DtF8'
  },
  {
    id: '8',
    name: 'Mountain Climbers',
    description: 'Dynamic cardio exercise that also strengthens core and upper body.',
    category: 'cardio',
    difficulty: 'intermediate',
    muscleGroups: ['core', 'shoulders', 'legs'],
    equipment: ['none'],
    instructions: [
      'Start in plank position with hands under shoulders',
      'Drive one knee toward chest, then quickly switch',
      'Maintain plank position throughout',
      'Keep core tight and hips low'
    ],
    duration: 60,
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=nmwgirgXLYM'
  },

  // Flexibility/Yoga Exercises
  {
    id: '9',
    name: 'Downward Dog',
    description: 'Fundamental yoga pose that stretches the entire posterior chain.',
    category: 'yoga',
    difficulty: 'beginner',
    muscleGroups: ['back', 'legs', 'shoulders'],
    equipment: ['yoga-mat'],
    instructions: [
      'Start on hands and knees',
      'Lift hips up and back, forming an inverted V',
      'Press hands and feet firmly into mat',
      'Keep head relaxed between arms',
      'Hold for 30-60 seconds'
    ],
    duration: 60,
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=1nJWLZ8_Kdg'
  },
  {
    id: '10',
    name: 'Warrior II Pose',
    description: 'Standing yoga pose that builds strength and improves balance.',
    category: 'yoga',
    difficulty: 'intermediate',
    muscleGroups: ['legs', 'core'],
    equipment: ['yoga-mat'],
    instructions: [
      'Step feet wide apart, turn right foot out 90 degrees',
      'Extend arms parallel to floor',
      'Bend right knee over ankle',
      'Gaze over right fingertips',
      'Hold for 30-60 seconds per side'
    ],
    duration: 60,
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=g5b7Jx4wJXg'
  },

  // HIIT Exercises
  {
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
      'Maintain quick, controlled movements',
      'Continue for specified time interval'
    ],
    duration: 30,
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=7e4yJZfDfGc'
  },
  {
    id: '12',
    name: 'Plank Jacks',
    description: 'Dynamic HIIT exercise combining plank hold with jumping jack motion.',
    category: 'hiit',
    difficulty: 'advanced',
    muscleGroups: ['core', 'shoulders', 'legs'],
    equipment: ['none'],
    instructions: [
      'Start in plank position',
      'Jump feet out wide, then back together',
      'Keep core tight and hips stable',
      'Maintain proper plank form throughout',
      'Continue for specified time interval'
    ],
    duration: 30,
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=8Do9t9RoSq4'
  }
]

export const categories: { id: ExerciseCategory; name: string; description: string; icon: string }[] = [
  { id: 'strength', name: 'Strength Training', description: 'Build muscle and increase strength', icon: '💪' },
  { id: 'cardio', name: 'Cardio', description: 'Improve cardiovascular fitness', icon: '❤️' },
  { id: 'yoga', name: 'Yoga', description: 'Enhance flexibility and mindfulness', icon: '🧘‍♀️' },
  { id: 'hiit', name: 'HIIT', description: 'High-intensity interval training', icon: '⚡' },
  { id: 'flexibility', name: 'Flexibility', description: 'Improve range of motion', icon: '🤸‍♀️' },
  { id: 'pilates', name: 'Pilates', description: 'Core strength and stability', icon: '🏃‍♀️' }
]

export const difficultyLevels = [
  { id: 'beginner', name: 'Beginner', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  { id: 'intermediate', name: 'Intermediate', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
  { id: 'advanced', name: 'Advanced', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' }
]

export const equipmentList: { id: Equipment; name: string }[] = [
  { id: 'none', name: 'No Equipment' },
  { id: 'dumbbells', name: 'Dumbbells' },
  { id: 'barbell', name: 'Barbell' },
  { id: 'resistance-bands', name: 'Resistance Bands' },
  { id: 'kettlebell', name: 'Kettlebell' },
  { id: 'pull-up-bar', name: 'Pull-up Bar' },
  { id: 'bench', name: 'Bench' },
  { id: 'medicine-ball', name: 'Medicine Ball' },
  { id: 'yoga-mat', name: 'Yoga Mat' }
]

import { Achievement } from '@/types'

export const achievementsData: Achievement[] = [
  // Workout Achievements
  {
    id: 'first-workout',
    name: 'First Steps',
    description: 'Complete your first workout',
    icon: '🎯',
    category: 'workout',
    requirement: 1,
    xpReward: 50,
    unlockedAt: '2024-01-10T10:00:00Z'
  },
  {
    id: 'workout-streak-7',
    name: 'Week Warrior',
    description: 'Maintain a 7-day workout streak',
    icon: '🔥',
    category: 'streak',
    requirement: 7,
    xpReward: 100,
    unlockedAt: '2024-01-14T10:00:00Z'
  },
  {
    id: 'workout-streak-30',
    name: 'Monthly Master',
    description: 'Maintain a 30-day workout streak',
    icon: '⚡',
    category: 'streak',
    requirement: 30,
    xpReward: 300
  },
  {
    id: 'total-workouts-10',
    name: 'Getting Started',
    description: 'Complete 10 workouts',
    icon: '🏃‍♂️',
    category: 'workout',
    requirement: 10,
    xpReward: 75,
    unlockedAt: '2024-01-12T10:00:00Z'
  },
  {
    id: 'total-workouts-50',
    name: 'Dedicated Athlete',
    description: 'Complete 50 workouts',
    icon: '💪',
    category: 'workout',
    requirement: 50,
    xpReward: 250,
    unlockedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'total-workouts-100',
    name: 'Century Club',
    description: 'Complete 100 workouts',
    icon: '🏆',
    category: 'workout',
    requirement: 100,
    xpReward: 500
  },

  // Progress Achievements
  {
    id: 'weight-loss-5',
    name: 'Slimmer You',
    description: 'Lose 5 pounds',
    icon: '⚖️',
    category: 'progress',
    requirement: 5,
    xpReward: 150,
    unlockedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'weight-loss-20',
    name: 'Transformation Titan',
    description: 'Lose 20 pounds',
    icon: '🌟',
    category: 'progress',
    requirement: 20,
    xpReward: 400
  },
  {
    id: 'measurement-change-2',
    name: 'Shrinking Waistline',
    description: 'Lose 2 inches from your waist',
    icon: '📏',
    category: 'progress',
    requirement: 2,
    xpReward: 125,
    unlockedAt: '2024-01-15T10:00:00Z'
  },

  // Social Achievements
  {
    id: 'share-workout',
    name: 'Social Butterfly',
    description: 'Share a workout on social media',
    icon: '📱',
    category: 'social',
    requirement: 1,
    xpReward: 25
  },
  {
    id: 'friend-challenge',
    name: 'Friendly Competition',
    description: 'Complete a challenge with a friend',
    icon: '🤝',
    category: 'social',
    requirement: 1,
    xpReward: 100
  },

  // Special Achievements
  {
    id: 'early-bird',
    name: 'Early Bird',
    description: 'Complete 5 workouts before 7 AM',
    icon: '🌅',
    category: 'workout',
    requirement: 5,
    xpReward: 200
  },
  {
    id: 'consistency-king',
    name: 'Consistency King',
    description: 'Work out 25 out of 30 days',
    icon: '👑',
    category: 'streak',
    requirement: 25,
    xpReward: 350
  },
  {
    id: 'strength-gain',
    name: 'Getting Stronger',
    description: 'Increase bench press by 20 pounds',
    icon: '🏋️‍♀️',
    category: 'progress',
    requirement: 20,
    xpReward: 175,
    unlockedAt: '2024-01-14T10:00:00Z'
  },
  {
    id: 'variety-seeker',
    name: 'Well Rounded',
    description: 'Try workouts from 5 different categories',
    icon: '🎪',
    category: 'workout',
    requirement: 5,
    xpReward: 150
  }
]

export const getUserAchievements = () => {
  return achievementsData.filter(achievement => achievement.unlockedAt)
}

export const getLockedAchievements = () => {
  return achievementsData.filter(achievement => !achievement.unlockedAt)
}

export const getTotalXPEarned = () => {
  return getUserAchievements().reduce((total, achievement) => total + achievement.xpReward, 0)
}

export const getAchievementCategories = () => {
  const categories = [
    { id: 'all', name: 'All Achievements', count: achievementsData.length },
    { id: 'workout', name: 'Workout', count: achievementsData.filter(a => a.category === 'workout').length },
    { id: 'streak', name: 'Streaks', count: achievementsData.filter(a => a.category === 'streak').length },
    { id: 'progress', name: 'Progress', count: achievementsData.filter(a => a.category === 'progress').length },
    { id: 'social', name: 'Social', count: achievementsData.filter(a => a.category === 'social').length }
  ]

  return categories.map(category => ({
    ...category,
    unlocked: achievementsData.filter(a => a.category === category.id && a.unlockedAt).length
  }))
}

export const getRecentAchievements = (limit: number = 5) => {
  return getUserAchievements()
    .sort((a, b) => new Date(b.unlockedAt!).getTime() - new Date(a.unlockedAt!).getTime())
    .slice(0, limit)
}

export const getNextAchievement = () => {
  const lockedAchievements = getLockedAchievements()
  // Return the achievement closest to being unlocked
  return lockedAchievements[0] || null
}

export const calculateProgress = (achievement: Achievement) => {
  // Mock progress calculation - in a real app, this would be based on actual user data
  const progressMap: { [key: string]: number } = {
    'workout-streak-7': 5, // 5/7 days
    'total-workouts-50': 15, // 15/50 workouts
    'weight-loss-20': 5, // 5/20 pounds
    'consistency-king': 18 // 18/25 days
  }

  return progressMap[achievement.id] || 0
}

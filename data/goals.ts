export interface Goal {
  id: string
  userId: string
  title: string
  description?: string
  category: GoalCategory
  type: GoalType
  targetValue: number
  currentValue: number
  unit: string
  startDate: string
  targetDate: string
  status: 'active' | 'completed' | 'paused' | 'expired'
  priority: 'low' | 'medium' | 'high'
  milestones: Milestone[]
  createdAt: string
  updatedAt: string
}

export interface Milestone {
  id: string
  goalId: string
  title: string
  description?: string
  targetValue: number
  isCompleted: boolean
  completedAt?: string
  reward?: string
}

export type GoalCategory =
  | 'fitness'
  | 'nutrition'
  | 'weight'
  | 'strength'
  | 'endurance'
  | 'flexibility'
  | 'health'
  | 'lifestyle'

export type GoalType =
  | 'weight_loss'
  | 'weight_gain'
  | 'muscle_gain'
  | 'strength_increase'
  | 'endurance_improvement'
  | 'flexibility_improvement'
  | 'calorie_intake'
  | 'protein_intake'
  | 'workout_frequency'
  | 'steps_per_day'
  | 'sleep_hours'
  | 'water_intake'

export interface GoalTemplate {
  id: string
  name: string
  description: string
  category: GoalCategory
  type: GoalType
  defaultTarget: number
  unit: string
  duration: number // days
  milestones: Omit<Milestone, 'id' | 'goalId' | 'isCompleted' | 'completedAt'>[]
}

export const goalTemplates: GoalTemplate[] = [
  {
    id: 'lose_5kg',
    name: 'Lose 5kg',
    description: 'Achieve sustainable weight loss through healthy habits',
    category: 'weight',
    type: 'weight_loss',
    defaultTarget: 5,
    unit: 'kg',
    duration: 90,
    milestones: [
      { title: 'First kg down', targetValue: 1, description: 'Great start!', reward: '🏆' },
      { title: 'Halfway there', targetValue: 2.5, description: 'Keep going!', reward: '💪' },
      { title: '3kg milestone', targetValue: 3, description: 'Amazing progress!', reward: '🎯' },
      { title: 'Goal achieved', targetValue: 5, description: 'Congratulations!', reward: '🏅' }
    ]
  },
  {
    id: 'gain_muscle',
    name: 'Gain 3kg of Muscle',
    description: 'Build muscle mass through consistent training and nutrition',
    category: 'strength',
    type: 'muscle_gain',
    defaultTarget: 3,
    unit: 'kg',
    duration: 120,
    milestones: [
      { title: 'First kg gained', targetValue: 1, description: 'Building momentum!', reward: '🏋️‍♂️' },
      { title: 'Halfway point', targetValue: 1.5, description: 'Growing stronger!', reward: '💪' },
      { title: '2kg milestone', targetValue: 2, description: 'Impressive gains!', reward: '🎯' },
      { title: 'Goal complete', targetValue: 3, description: 'Muscle master!', reward: '🏆' }
    ]
  },
  {
    id: 'workout_4x_week',
    name: '4 Workouts per Week',
    description: 'Establish a consistent workout routine',
    category: 'fitness',
    type: 'workout_frequency',
    defaultTarget: 16, // 4 workouts per week for 4 weeks
    unit: 'workouts',
    duration: 28,
    milestones: [
      { title: 'First week complete', targetValue: 4, description: 'Great consistency!', reward: '🔥' },
      { title: 'Two weeks strong', targetValue: 8, description: 'Building habits!', reward: '💪' },
      { title: 'Halfway there', targetValue: 12, description: 'Staying committed!', reward: '🎯' },
      { title: '4 weeks achieved', targetValue: 16, description: 'Habit formed!', reward: '🏆' }
    ]
  },
  {
    id: 'protein_goal',
    name: '150g Protein Daily',
    description: 'Meet your daily protein intake goal for muscle recovery',
    category: 'nutrition',
    type: 'protein_intake',
    defaultTarget: 150,
    unit: 'g/day',
    duration: 30,
    milestones: [
      { title: 'Week 1 complete', targetValue: 7, description: 'Protein power!', reward: '🥩' },
      { title: 'Two weeks done', targetValue: 14, description: 'Fueling gains!', reward: '💪' },
      { title: 'Halfway point', targetValue: 15, description: 'Staying strong!', reward: '🎯' },
      { title: 'Protein champion', targetValue: 30, description: 'Goal mastered!', reward: '🏆' }
    ]
  },
  {
    id: 'flexibility_goal',
    name: 'Improve Flexibility',
    description: 'Increase range of motion through consistent stretching',
    category: 'flexibility',
    type: 'flexibility_improvement',
    defaultTarget: 10, // 10 flexibility sessions
    unit: 'sessions',
    duration: 30,
    milestones: [
      { title: 'First stretch session', targetValue: 1, description: 'Great start!', reward: '🤸‍♀️' },
      { title: 'Week 1 complete', targetValue: 7, description: 'Building flexibility!', reward: '💪' },
      { title: 'Halfway there', targetValue: 5, description: 'Feeling looser!', reward: '🎯' },
      { title: 'Goal achieved', targetValue: 10, description: 'Flexible and strong!', reward: '🏆' }
    ]
  }
]

export const sampleGoals: Goal[] = [
  {
    id: '1',
    userId: '1',
    title: 'Lose 5kg in 3 months',
    description: 'Healthy weight loss through balanced diet and regular exercise',
    category: 'weight',
    type: 'weight_loss',
    targetValue: 5,
    currentValue: 2.3,
    unit: 'kg',
    startDate: '2024-01-01',
    targetDate: '2024-04-01',
    status: 'active',
    priority: 'high',
    milestones: [
      {
        id: '1-1',
        goalId: '1',
        title: 'First kg down',
        targetValue: 1,
        isCompleted: true,
        completedAt: '2024-01-15',
        reward: '🏆'
      },
      {
        id: '1-2',
        goalId: '1',
        title: 'Halfway there',
        targetValue: 2.5,
        isCompleted: true,
        completedAt: '2024-01-20',
        reward: '💪'
      },
      {
        id: '1-3',
        goalId: '1',
        title: '3kg milestone',
        targetValue: 3,
        isCompleted: false,
        reward: '🎯'
      }
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  },
  {
    id: '2',
    userId: '1',
    title: '4 workouts per week',
    description: 'Build consistency with regular training sessions',
    category: 'fitness',
    type: 'workout_frequency',
    targetValue: 16,
    currentValue: 12,
    unit: 'workouts',
    startDate: '2024-01-01',
    targetDate: '2024-02-01',
    status: 'active',
    priority: 'high',
    milestones: [
      {
        id: '2-1',
        goalId: '2',
        title: 'First week complete',
        targetValue: 4,
        isCompleted: true,
        completedAt: '2024-01-07',
        reward: '🔥'
      },
      {
        id: '2-2',
        goalId: '2',
        title: 'Two weeks strong',
        targetValue: 8,
        isCompleted: true,
        completedAt: '2024-01-14',
        reward: '💪'
      }
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  }
]

export const getGoalsByStatus = (status: Goal['status']) => {
  return sampleGoals.filter(goal => goal.status === status)
}

export const getGoalsByCategory = (category: GoalCategory) => {
  return sampleGoals.filter(goal => goal.category === category)
}

export const calculateGoalProgress = (goal: Goal) => {
  return Math.min((goal.currentValue / goal.targetValue) * 100, 100)
}

export const getUpcomingMilestones = (goal: Goal) => {
  return goal.milestones.filter(milestone => !milestone.isCompleted)
}

export const getCompletedMilestones = (goal: Goal) => {
  return goal.milestones.filter(milestone => milestone.isCompleted)
}

export const isGoalOverdue = (goal: Goal) => {
  return new Date(goal.targetDate) < new Date() && goal.status === 'active'
}

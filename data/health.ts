export interface HealthMetrics {
  id: string
  userId: string
  date: string
  steps: number
  stepsGoal: number
  heartRate?: {
    resting: number
    max: number
    zones?: {
      fatBurn: { min: number; max: number; time: number }
      cardio: { min: number; max: number; time: number }
      peak: { min: number; max: number; time: number }
    }
  }
  sleep?: {
    duration: number // hours
    quality: 'poor' | 'fair' | 'good' | 'excellent'
    deepSleep: number // hours
    remSleep: number // hours
    awakeTime: number // minutes
  }
  weight?: number
  bodyFat?: number
  muscleMass?: number
  waterIntake?: number // ml
  caloriesBurned?: number
  activeMinutes?: number
  createdAt: string
}

export interface HealthGoals {
  dailySteps: number
  weeklyActiveMinutes: number
  sleepHours: number
  restingHeartRate: number
  waterIntake: number // ml
  weight?: number
  bodyFat?: number
}

export interface HealthInsight {
  id: string
  type: 'achievement' | 'improvement' | 'warning' | 'tip'
  title: string
  description: string
  metric: string
  value?: number
  trend?: 'up' | 'down' | 'stable'
  date: string
  actionable?: boolean
}

export const defaultHealthGoals: HealthGoals = {
  dailySteps: 10000,
  weeklyActiveMinutes: 150,
  sleepHours: 8,
  restingHeartRate: 60,
  waterIntake: 2000
}

export const sampleHealthMetrics: HealthMetrics[] = [
  {
    id: '1',
    userId: '1',
    date: '2024-01-15',
    steps: 12450,
    stepsGoal: 10000,
    heartRate: {
      resting: 58,
      max: 185,
      zones: {
        fatBurn: { min: 120, max: 150, time: 45 },
        cardio: { min: 150, max: 170, time: 25 },
        peak: { min: 170, max: 185, time: 10 }
      }
    },
    sleep: {
      duration: 7.5,
      quality: 'good',
      deepSleep: 1.8,
      remSleep: 2.1,
      awakeTime: 15
    },
    waterIntake: 1850,
    caloriesBurned: 320,
    activeMinutes: 67,
    createdAt: '2024-01-15T08:00:00Z'
  },
  {
    id: '2',
    userId: '1',
    date: '2024-01-14',
    steps: 15680,
    stepsGoal: 10000,
    heartRate: {
      resting: 60,
      max: 178,
      zones: {
        fatBurn: { min: 122, max: 152, time: 52 },
        cardio: { min: 152, max: 165, time: 18 },
        peak: { min: 165, max: 178, time: 5 }
      }
    },
    sleep: {
      duration: 8.2,
      quality: 'excellent',
      deepSleep: 2.1,
      remSleep: 2.4,
      awakeTime: 8
    },
    waterIntake: 2100,
    caloriesBurned: 385,
    activeMinutes: 89,
    createdAt: '2024-01-14T08:00:00Z'
  },
  {
    id: '3',
    userId: '1',
    date: '2024-01-13',
    steps: 8920,
    stepsGoal: 10000,
    heartRate: {
      resting: 62,
      max: 165,
      zones: {
        fatBurn: { min: 125, max: 155, time: 35 },
        cardio: { min: 155, max: 160, time: 12 },
        peak: { min: 160, max: 165, time: 3 }
      }
    },
    sleep: {
      duration: 6.8,
      quality: 'fair',
      deepSleep: 1.2,
      remSleep: 1.8,
      awakeTime: 25
    },
    waterIntake: 1650,
    caloriesBurned: 245,
    activeMinutes: 42,
    createdAt: '2024-01-13T08:00:00Z'
  }
]

export const getHealthMetricsForDate = (date: string) => {
  return sampleHealthMetrics.find(metrics => metrics.date === date)
}

export const getHealthMetricsForRange = (startDate: string, endDate: string) => {
  return sampleHealthMetrics.filter(metrics =>
    metrics.date >= startDate && metrics.date <= endDate
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

export const calculateHealthAverages = (metrics: HealthMetrics[]) => {
  if (metrics.length === 0) return null

  return {
    avgSteps: Math.round(metrics.reduce((sum, m) => sum + m.steps, 0) / metrics.length),
    avgSleep: metrics.reduce((sum, m) => sum + (m.sleep?.duration || 0), 0) / metrics.length,
    avgRestingHR: Math.round(metrics.reduce((sum, m) => sum + (m.heartRate?.resting || 0), 0) / metrics.length),
    avgActiveMinutes: Math.round(metrics.reduce((sum, m) => sum + (m.activeMinutes || 0), 0) / metrics.length),
    avgWaterIntake: Math.round(metrics.reduce((sum, m) => sum + (m.waterIntake || 0), 0) / metrics.length),
    totalSteps: metrics.reduce((sum, m) => sum + m.steps, 0),
    totalActiveMinutes: metrics.reduce((sum, m) => sum + (m.activeMinutes || 0), 0),
    totalWaterIntake: metrics.reduce((sum, m) => sum + (m.waterIntake || 0), 0)
  }
}

export const generateHealthInsights = (metrics: HealthMetrics[], goals: HealthGoals): HealthInsight[] => {
  const insights: HealthInsight[] = []
  const latest = metrics[metrics.length - 1]

  if (!latest) return insights

  // Steps insights
  if (latest.steps >= goals.dailySteps) {
    insights.push({
      id: 'steps-goal-achieved',
      type: 'achievement',
      title: 'Steps Goal Achieved! 🎯',
      description: `You hit your ${goals.dailySteps.toLocaleString()} steps goal today!`,
      metric: 'steps',
      value: latest.steps,
      date: latest.date
    })
  } else if (latest.steps >= goals.dailySteps * 0.8) {
    insights.push({
      id: 'steps-goal-close',
      type: 'improvement',
      title: 'Almost there!',
      description: `You're ${Math.round((goals.dailySteps - latest.steps) / 100) * 100} steps away from your goal.`,
      metric: 'steps',
      value: latest.steps,
      date: latest.date,
      actionable: true
    })
  }

  // Sleep insights
  if (latest.sleep) {
    if (latest.sleep.duration >= goals.sleepHours) {
      insights.push({
        id: 'sleep-goal-achieved',
        type: 'achievement',
        title: 'Well Rested! 😴',
        description: `You got ${latest.sleep.duration} hours of sleep - great recovery!`,
        metric: 'sleep',
        value: latest.sleep.duration,
        date: latest.date
      })
    } else if (latest.sleep.duration < 7) {
      insights.push({
        id: 'sleep-warning',
        type: 'warning',
        title: 'Low Sleep Alert',
        description: `Only ${latest.sleep.duration} hours of sleep. Consider improving your sleep routine.`,
        metric: 'sleep',
        value: latest.sleep.duration,
        date: latest.date,
        actionable: true
      })
    }
  }

  // Heart rate insights
  if (latest.heartRate && metrics.length > 1) {
    const previous = metrics[metrics.length - 2]
    if (previous.heartRate) {
      const hrChange = previous.heartRate.resting - latest.heartRate.resting
      if (hrChange > 2) {
        insights.push({
          id: 'hr-improvement',
          type: 'improvement',
          title: 'Heart Rate Improving!',
          description: `Your resting heart rate dropped by ${hrChange} bpm. Great cardiovascular fitness!`,
          metric: 'heartRate',
          value: latest.heartRate.resting,
          trend: 'down',
          date: latest.date
        })
      }
    }
  }

  // Activity insights
  if (latest.activeMinutes && latest.activeMinutes >= 30) {
    insights.push({
      id: 'activity-goal-achieved',
      type: 'achievement',
      title: 'Active Day! 🏃‍♀️',
      description: `${latest.activeMinutes} minutes of activity today. Keep it up!`,
      metric: 'activeMinutes',
      value: latest.activeMinutes,
      date: latest.date
    })
  }

  // Water intake insights
  if (latest.waterIntake && latest.waterIntake >= goals.waterIntake) {
    insights.push({
      id: 'water-goal-achieved',
      type: 'achievement',
      title: 'Hydration Champion! 💧',
      description: `You drank ${Math.round(latest.waterIntake / 1000 * 10) / 10}L of water today!`,
      metric: 'waterIntake',
      value: latest.waterIntake,
      date: latest.date
    })
  }

  return insights
}

export const getHeartRateZones = (age?: number) => {
  // Calculate max heart rate (simplified formula)
  const maxHR = age ? 220 - age : 190

  return {
    fatBurn: { min: Math.round(maxHR * 0.5), max: Math.round(maxHR * 0.69) },
    cardio: { min: Math.round(maxHR * 0.7), max: Math.round(maxHR * 0.84) },
    peak: { min: Math.round(maxHR * 0.85), max: maxHR }
  }
}

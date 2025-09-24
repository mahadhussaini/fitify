'use client'

import { useState } from 'react'
import { sampleHealthMetrics, getHealthMetricsForRange, generateHealthInsights, defaultHealthGoals } from '@/data/health'
import { format, subDays } from 'date-fns'
import {
  LightBulbIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  InformationCircleIcon,
  ChartBarIcon,
  HeartIcon,
  MoonIcon
} from '@heroicons/react/24/outline'

export default function HealthInsights() {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d'>('7d')

  const endDate = new Date()
  const startDate = selectedPeriod === '7d' ? subDays(endDate, 7) : subDays(endDate, 30)
  const metrics = getHealthMetricsForRange(
    format(startDate, 'yyyy-MM-dd'),
    format(endDate, 'yyyy-MM-dd')
  )

  const insights = generateHealthInsights(metrics, defaultHealthGoals)

  // Generate additional insights
  const additionalInsights = []

  // Steps consistency
  const stepsConsistency = metrics.filter(m => m.steps >= defaultHealthGoals.dailySteps).length / metrics.length * 100
  if (stepsConsistency >= 80) {
    additionalInsights.push({
      id: 'steps-consistency-high',
      type: 'achievement',
      title: 'Consistent Step Goal Achiever!',
      description: `You've hit your ${defaultHealthGoals.dailySteps.toLocaleString()} step goal ${Math.round(stepsConsistency)}% of days this ${selectedPeriod === '7d' ? 'week' : 'month'}. Keep it up!`,
      metric: 'steps',
      actionable: false
    })
  }

  // Sleep quality trend
  const recentSleep = metrics.slice(-3)
  const avgRecentSleep = recentSleep.reduce((sum, m) => sum + (m.sleep?.duration || 0), 0) / recentSleep.length
  const avgOlderSleep = metrics.slice(0, -3).reduce((sum, m) => sum + (m.sleep?.duration || 0), 0) / Math.max(metrics.slice(0, -3).length, 1)

  if (avgRecentSleep > avgOlderSleep + 0.5) {
    additionalInsights.push({
      id: 'sleep-improvement',
      type: 'improvement',
      title: 'Sleep Quality Improving',
      description: `Your recent sleep duration (${avgRecentSleep.toFixed(1)}h) is better than your earlier average (${avgOlderSleep.toFixed(1)}h). Great progress!`,
      metric: 'sleep',
      actionable: false
    })
  }

  // Heart rate recovery
  const latest = metrics[metrics.length - 1]
  const previous = metrics[metrics.length - 2]
  if (latest?.heartRate?.resting && previous?.heartRate?.resting) {
    const hrChange = previous.heartRate.resting - latest.heartRate.resting
    if (hrChange >= 3) {
      additionalInsights.push({
        id: 'hr-recovery',
        type: 'improvement',
        title: 'Cardiovascular Fitness Improving',
        description: `Your resting heart rate has decreased by ${hrChange} bpm, indicating better cardiovascular fitness.`,
        metric: 'heartRate',
        actionable: false
      })
    }
  }

  // Water intake consistency
  const waterDays = metrics.filter(m => (m.waterIntake || 0) >= defaultHealthGoals.waterIntake).length
  if (waterDays >= metrics.length * 0.7) {
    additionalInsights.push({
      id: 'hydration-consistent',
      type: 'achievement',
      title: 'Hydration Champion',
      description: `You've maintained good hydration ${waterDays}/${metrics.length} days this ${selectedPeriod === '7d' ? 'week' : 'month'}.`,
      metric: 'waterIntake',
      actionable: false
    })
  }

  const allInsights = [...insights, ...additionalInsights]

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'achievement':
        return CheckCircleIcon
      case 'improvement':
        return ArrowTrendingUpIcon
      case 'warning':
        return ExclamationTriangleIcon
      case 'tip':
        return LightBulbIcon
      default:
        return InformationCircleIcon
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'achievement':
        return 'text-green-600 bg-green-50 dark:bg-green-900'
      case 'improvement':
        return 'text-blue-600 bg-blue-50 dark:bg-blue-900'
      case 'warning':
        return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900'
      case 'tip':
        return 'text-purple-600 bg-purple-50 dark:bg-purple-900'
      default:
        return 'text-gray-600 bg-gray-50 dark:bg-gray-900'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Health Insights
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            AI-powered insights and recommendations based on your health data
          </p>
        </div>

        <div className="flex space-x-2">
          {['7d', '30d'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period as any)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                selectedPeriod === period
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Insights Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {allInsights.filter(i => i.type === 'achievement').length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Achievements</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {allInsights.filter(i => i.type === 'improvement').length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Improvements</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
            {allInsights.filter(i => i.type === 'warning').length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Warnings</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {allInsights.filter(i => i.type === 'tip').length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Tips</div>
        </div>
      </div>

      {/* Insights List */}
      {allInsights.length > 0 ? (
        <div className="space-y-4">
          {allInsights.map((insight) => {
            const IconComponent = getInsightIcon(insight.type)
            return (
              <div
                key={insight.id}
                className={`card border-l-4 ${
                  insight.type === 'achievement' ? 'border-l-green-500' :
                  insight.type === 'improvement' ? 'border-l-blue-500' :
                  insight.type === 'warning' ? 'border-l-yellow-500' :
                  'border-l-purple-500'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-2 rounded-lg ${getInsightColor(insight.type)}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {insight.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                      {insight.description}
                    </p>
                    {insight.actionable && (
                      <div className="mt-3">
                        <button className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium">
                          Take Action →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <ChartBarIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No insights available
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Keep logging your health data to receive personalized insights and recommendations.
          </p>
        </div>
      )}

      {/* Health Categories Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <HeartIcon className="w-6 h-6 text-red-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Cardiovascular
            </h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex justify-between">
              <span>Resting HR</span>
              <span className="font-medium">{latest?.heartRate?.resting || 'N/A'} bpm</span>
            </div>
            <div className="flex justify-between">
              <span>HR Variability</span>
              <span className="font-medium">Good</span>
            </div>
            <div className="flex justify-between">
              <span>Zone Training</span>
              <span className="font-medium">Active</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <MoonIcon className="w-6 h-6 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Sleep & Recovery
            </h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex justify-between">
              <span>Avg Duration</span>
              <span className="font-medium">{(metrics.reduce((sum, m) => sum + (m.sleep?.duration || 0), 0) / metrics.length).toFixed(1)}h</span>
            </div>
            <div className="flex justify-between">
              <span>Sleep Quality</span>
              <span className="font-medium">Good</span>
            </div>
            <div className="flex justify-between">
              <span>Recovery Score</span>
              <span className="font-medium">85%</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <ChartBarIcon className="w-6 h-6 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Activity & Fitness
            </h3>
          </div>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex justify-between">
              <span>Daily Steps</span>
              <span className="font-medium">{Math.round(metrics.reduce((sum, m) => sum + m.steps, 0) / metrics.length).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Active Minutes</span>
              <span className="font-medium">{Math.round(metrics.reduce((sum, m) => sum + (m.activeMinutes || 0), 0) / metrics.length)}/day</span>
            </div>
            <div className="flex justify-between">
              <span>Fitness Level</span>
              <span className="font-medium">Intermediate</span>
            </div>
          </div>
        </div>
      </div>

      {/* Personalized Recommendations */}
      <div className="card bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Personalized Recommendations
        </h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-white dark:bg-gray-800 rounded-lg">
            <LightBulbIcon className="w-5 h-5 text-primary-600 mt-0.5" />
            <div>
              <div className="font-medium text-gray-900 dark:text-white">
                Optimize Your Sleep Schedule
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Based on your sleep data, try going to bed 30 minutes earlier to reach your 8-hour goal.
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-white dark:bg-gray-800 rounded-lg">
            <HeartIcon className="w-5 h-5 text-red-600 mt-0.5" />
            <div>
              <div className="font-medium text-gray-900 dark:text-white">
                Incorporate More Zone 2 Training
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Your heart rate data suggests adding longer, easier cardio sessions for better endurance.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

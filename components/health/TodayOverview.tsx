import { getHealthMetricsForDate, defaultHealthGoals, generateHealthInsights } from '@/data/health'
import { format } from 'date-fns'
import Button from '@/components/ui/Button'
import {
  MapPinIcon,
  HeartIcon,
  MoonIcon,
  CloudIcon,
  FireIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

export default function TodayOverview() {
  const today = format(new Date(), 'yyyy-MM-dd')
  const todaysMetrics = getHealthMetricsForDate(today)
  const insights = todaysMetrics ? generateHealthInsights([todaysMetrics], defaultHealthGoals) : []

  const metrics = [
    {
      name: 'Steps',
      value: todaysMetrics?.steps || 0,
      goal: defaultHealthGoals.dailySteps,
      unit: '',
      icon: MapPinIcon,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900'
    },
    {
      name: 'Heart Rate',
      value: todaysMetrics?.heartRate?.resting || 0,
      goal: defaultHealthGoals.restingHeartRate,
      unit: 'bpm',
      icon: HeartIcon,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-900'
    },
    {
      name: 'Sleep',
      value: todaysMetrics?.sleep?.duration || 0,
      goal: defaultHealthGoals.sleepHours,
      unit: 'h',
      icon: MoonIcon,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900'
    },
    {
      name: 'Water',
      value: (todaysMetrics?.waterIntake || 0) / 1000,
      goal: defaultHealthGoals.waterIntake / 1000,
      unit: 'L',
      icon: CloudIcon,
      color: 'text-cyan-600 dark:text-cyan-400',
      bgColor: 'bg-cyan-100 dark:bg-cyan-900'
    },
    {
      name: 'Active Minutes',
      value: todaysMetrics?.activeMinutes || 0,
      goal: defaultHealthGoals.weeklyActiveMinutes / 7, // Daily average
      unit: 'min',
      icon: FireIcon,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-100 dark:bg-orange-900'
    },
    {
      name: 'Calories Burned',
      value: todaysMetrics?.caloriesBurned || 0,
      goal: 300, // Approximate daily goal
      unit: 'cal',
      icon: FireIcon,
      color: 'text-yellow-600 dark:text-yellow-400',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Today's Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {metrics.map((metric) => {
          const progress = metric.goal > 0 ? (metric.value / metric.goal) * 100 : 0
          const IconComponent = metric.icon

          return (
            <div key={metric.name} className="card">
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                  <IconComponent className={`w-5 h-5 ${metric.color}`} />
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {Math.round(progress)}%
                </span>
              </div>

              <div className="mb-2">
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {metric.value.toFixed(metric.unit === 'h' ? 1 : 0)}{metric.unit}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {metric.name}
                </div>
              </div>

              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
                <div
                  className={`h-1 rounded-full ${
                    progress >= 90 ? 'bg-green-500' :
                    progress >= 70 ? 'bg-yellow-500' : 'bg-primary-500'
                  }`}
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>

              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Goal: {metric.goal}{metric.unit}
              </div>
            </div>
          )
        })}
      </div>

      {/* Heart Rate Zones (if available) */}
      {todaysMetrics?.heartRate?.zones && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Heart Rate Zones Today
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span className="text-sm text-gray-900 dark:text-white">Fat Burn Zone</span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {todaysMetrics.heartRate.zones.fatBurn.time} min
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                <span className="text-sm text-gray-900 dark:text-white">Cardio Zone</span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {todaysMetrics.heartRate.zones.cardio.time} min
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span className="text-sm text-gray-900 dark:text-white">Peak Zone</span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {todaysMetrics.heartRate.zones.peak.time} min
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Today's Insights */}
      {insights.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Today's Insights
          </h3>
          <div className="space-y-3">
            {insights.slice(0, 3).map((insight) => (
              <div key={insight.id} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className={`text-xl ${insight.type === 'achievement' ? '🎉' : insight.type === 'improvement' ? '📈' : insight.type === 'warning' ? '⚠️' : '💡'}`}>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {insight.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {insight.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Button variant="secondary" className="text-sm">
            <MapPinIcon className="w-4 h-4 mr-2" />
            Log Steps
          </Button>
          <Button variant="secondary" className="text-sm">
            <HeartIcon className="w-4 h-4 mr-2" />
            Heart Rate
          </Button>
          <Button variant="secondary" className="text-sm">
            <CloudIcon className="w-4 h-4 mr-2" />
            Water Intake
          </Button>
          <Button variant="secondary" className="text-sm">
            <ClockIcon className="w-4 h-4 mr-2" />
            Sleep Log
          </Button>
        </div>
      </div>
    </div>
  )
}

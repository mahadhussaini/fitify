import { useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { getHealthMetricsForRange, defaultHealthGoals } from '@/data/health'
import { format, subDays } from 'date-fns'
import Button from '@/components/ui/Button'
import {
  MapPinIcon,
  PlusIcon,
  TrophyIcon
} from '@heroicons/react/24/outline'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

export default function StepsTracker() {
  const [timeframe, setTimeframe] = useState<'7d' | '30d'>('7d')

  const endDate = new Date()
  const startDate = timeframe === '7d' ? subDays(endDate, 7) : subDays(endDate, 30)
  const metrics = getHealthMetricsForRange(
    format(startDate, 'yyyy-MM-dd'),
    format(endDate, 'yyyy-MM-dd')
  )

  const chartData = {
    labels: metrics.map(m => format(new Date(m.date), 'MMM d')),
    datasets: [
      {
        label: 'Daily Steps',
        data: metrics.map(m => m.steps),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      {
        label: 'Goal',
        data: metrics.map(() => defaultHealthGoals.dailySteps),
        borderColor: 'rgb(156, 163, 175)',
        borderDash: [5, 5],
        fill: false,
        pointRadius: 0,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
      },
      y: {
        grid: {
          color: 'rgba(107, 114, 128, 0.1)',
        },
        border: {
          display: false,
        },
        ticks: {
          callback: (value: any) => `${(value / 1000).toFixed(0)}K`
        }
      },
    },
  }

  const totalSteps = metrics.reduce((sum, m) => sum + m.steps, 0)
  const averageSteps = Math.round(totalSteps / metrics.length)
  const goalAchievedDays = metrics.filter(m => m.steps >= defaultHealthGoals.dailySteps).length
  const bestDay = metrics.reduce((best, current) => current.steps > best.steps ? current : best)

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Steps Tracker
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor your daily activity and step count
          </p>
        </div>

        <div className="flex space-x-2">
          {['7d', '30d'].map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period as any)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                timeframe === period
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {totalSteps.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Steps</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {averageSteps.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Daily Average</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {goalAchievedDays}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Goal Days</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
            {bestDay.steps.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Best Day</div>
        </div>
      </div>

      {/* Steps Chart */}
      <div className="card">
        <div className="h-80">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Activity
        </h3>
        <div className="space-y-3">
          {metrics.slice(-7).reverse().map((metric) => (
            <div key={metric.date} className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <MapPinIcon className="w-5 h-5 text-blue-600" />
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {format(new Date(metric.date), 'EEEE, MMM d')}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {metric.steps.toLocaleString()} steps
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-medium ${
                  metric.steps >= defaultHealthGoals.dailySteps
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-gray-600 dark:text-gray-400'
                }`}>
                  {metric.steps >= defaultHealthGoals.dailySteps ? 'Goal Met' : `${(defaultHealthGoals.dailySteps - metric.steps).toLocaleString()} to go`}
                </div>
                {metric.activeMinutes && (
                  <div className="text-xs text-gray-500 dark:text-gray-500">
                    {metric.activeMinutes} active min
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="card bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900">
        <div className="flex items-center space-x-3 mb-4">
          <TrophyIcon className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Step Achievements
          </h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl">🏃‍♂️</div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">10K Club</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">Hit 10K steps</div>
          </div>
          <div className="text-center">
            <div className="text-2xl">🔥</div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">Consistency</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">7 days in a row</div>
          </div>
          <div className="text-center">
            <div className="text-2xl">📈</div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">Progress</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">Beat personal best</div>
          </div>
          <div className="text-center">
            <div className="text-2xl">🎯</div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">Marathon</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">26.2 miles walked</div>
          </div>
        </div>
      </div>
    </div>
  )
}

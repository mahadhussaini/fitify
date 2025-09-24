'use client'

import { useState } from 'react'
import { Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { sampleHealthMetrics, getHealthMetricsForRange, defaultHealthGoals } from '@/data/health'
import { format, subDays } from 'date-fns'
import {
  MoonIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

export default function SleepTracker() {
  const [timeframe, setTimeframe] = useState<'7d' | '30d'>('7d')

  const endDate = new Date()
  const startDate = timeframe === '7d' ? subDays(endDate, 7) : subDays(endDate, 30)
  const metrics = getHealthMetricsForRange(
    format(startDate, 'yyyy-MM-dd'),
    format(endDate, 'yyyy-MM-dd')
  )

  // Sleep duration chart
  const sleepChartData = {
    labels: metrics.map(m => format(new Date(m.date), 'MMM d')),
    datasets: [
      {
        label: 'Sleep Duration',
        data: metrics.map(m => m.sleep?.duration || 0),
        borderColor: 'rgb(147, 51, 234)',
        backgroundColor: 'rgba(147, 51, 234, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(147, 51, 234)',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      {
        label: 'Target Sleep',
        data: metrics.map(() => defaultHealthGoals.sleepHours),
        borderColor: 'rgb(34, 197, 94)',
        borderDash: [5, 5],
        fill: false,
        pointRadius: 0,
      }
    ]
  }

  // Sleep quality chart
  const qualityData = metrics.reduce((acc, m) => {
    const quality = m.sleep?.quality || 'unknown'
    acc[quality] = (acc[quality] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const qualityChartData = {
    labels: Object.keys(qualityData),
    datasets: [
      {
        label: 'Nights',
        data: Object.values(qualityData),
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)', // excellent
          'rgba(59, 130, 246, 0.8)', // good
          'rgba(245, 158, 11, 0.8)', // fair
          'rgba(239, 68, 68, 0.8)', // poor
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(239, 68, 68, 1)',
        ],
        borderWidth: 1,
        borderRadius: 4
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.8)',
        titleColor: 'white',
        bodyColor: 'white'
      }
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
          callback: (value: any) => `${value}h`
        },
        min: 0,
        max: 12
      }
    }
  }

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  }

  const avgSleepDuration = metrics.reduce((sum, m) => sum + (m.sleep?.duration || 0), 0) / metrics.length
  const avgDeepSleep = metrics.reduce((sum, m) => sum + (m.sleep?.deepSleep || 0), 0) / metrics.length
  const avgREM = metrics.reduce((sum, m) => sum + (m.sleep?.remSleep || 0), 0) / metrics.length
  const avgAwakeTime = metrics.reduce((sum, m) => sum + (m.sleep?.awakeTime || 0), 0) / metrics.length

  const sleepEfficiency = avgSleepDuration > 0
    ? Math.round(((avgSleepDuration * 60 - avgAwakeTime) / (avgSleepDuration * 60)) * 100)
    : 0

  const latest = metrics[metrics.length - 1]
  const previous = metrics[metrics.length - 2]

  const sleepTrend = latest?.sleep?.duration && previous?.sleep?.duration
    ? latest.sleep.duration - previous.sleep.duration
    : 0

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Sleep Tracker
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor your sleep patterns and quality for better recovery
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

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {avgSleepDuration.toFixed(1)}h
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Avg Sleep</div>
          <div className="flex items-center justify-center mt-1">
            {sleepTrend > 0 ? (
              <ArrowTrendingUpIcon className="w-4 h-4 text-green-500" />
            ) : sleepTrend < 0 ? (
              <ArrowTrendingUpIcon className="w-4 h-4 text-red-500 transform rotate-180" />
            ) : null}
            <span className={`text-xs ml-1 ${
              sleepTrend > 0 ? 'text-green-500' : sleepTrend < 0 ? 'text-red-500' : 'text-gray-500'
            }`}>
              {sleepTrend !== 0 && `${Math.abs(sleepTrend).toFixed(1)}h`}
            </span>
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {sleepEfficiency}%
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Sleep Efficiency</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            Quality score
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {avgDeepSleep.toFixed(1)}h
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Deep Sleep</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            Per night
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
            {avgREM.toFixed(1)}h
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">REM Sleep</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            Per night
          </div>
        </div>
      </div>

      {/* Sleep Duration Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Sleep Duration Trends
        </h3>
        <div className="h-80">
          <Line data={sleepChartData} options={chartOptions} />
        </div>
      </div>

      {/* Sleep Quality Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Sleep Quality Distribution
          </h3>
          <div className="h-64">
            <Bar data={qualityChartData} options={barOptions} />
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Sleep Stages
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-blue-800 dark:text-blue-200">Light Sleep</div>
                  <div className="text-sm text-blue-600 dark:text-blue-400">
                    {(avgSleepDuration - avgDeepSleep - avgREM).toFixed(1)}h per night
                  </div>
                </div>
              </div>
              <div className="text-sm font-medium text-blue-800 dark:text-blue-200">
                {avgSleepDuration > 0 ? Math.round(((avgSleepDuration - avgDeepSleep - avgREM) / avgSleepDuration) * 100) : 0}%
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-purple-800 dark:text-purple-200">Deep Sleep</div>
                  <div className="text-sm text-purple-600 dark:text-purple-400">
                    {avgDeepSleep.toFixed(1)}h per night
                  </div>
                </div>
              </div>
              <div className="text-sm font-medium text-purple-800 dark:text-purple-200">
                {avgSleepDuration > 0 ? Math.round((avgDeepSleep / avgSleepDuration) * 100) : 0}%
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium text-green-800 dark:text-green-200">REM Sleep</div>
                  <div className="text-sm text-green-600 dark:text-green-400">
                    {avgREM.toFixed(1)}h per night
                  </div>
                </div>
              </div>
              <div className="text-sm font-medium text-green-800 dark:text-green-200">
                {avgSleepDuration > 0 ? Math.round((avgREM / avgSleepDuration) * 100) : 0}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sleep Insights */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Sleep Insights & Recommendations
        </h3>
        <div className="space-y-3">
          {avgSleepDuration >= defaultHealthGoals.sleepHours ? (
            <div className="flex items-start space-x-3 p-3 bg-green-50 dark:bg-green-900 rounded-lg">
              <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <div className="font-medium text-green-800 dark:text-green-200">
                  Great Sleep Duration!
                </div>
                <div className="text-sm text-green-600 dark:text-green-400">
                  You're getting {avgSleepDuration.toFixed(1)} hours on average, which meets the recommended {defaultHealthGoals.sleepHours} hours.
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
              <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <div className="font-medium text-yellow-800 dark:text-yellow-200">
                  Consider Improving Sleep Duration
                </div>
                <div className="text-sm text-yellow-600 dark:text-yellow-400">
                  You're averaging {avgSleepDuration.toFixed(1)} hours. Aim for {defaultHealthGoals.sleepHours} hours for optimal recovery.
                </div>
              </div>
            </div>
          )}

          {sleepEfficiency >= 85 ? (
            <div className="flex items-start space-x-3 p-3 bg-green-50 dark:bg-green-900 rounded-lg">
              <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <div className="font-medium text-green-800 dark:text-green-200">
                  Excellent Sleep Efficiency
                </div>
                <div className="text-sm text-green-600 dark:text-green-400">
                  Your sleep efficiency of {sleepEfficiency}% indicates high-quality sleep with minimal awakenings.
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-start space-x-3 p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
              <MoonIcon className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <div className="font-medium text-blue-800 dark:text-blue-200">
                  Sleep Quality Tips
                </div>
                <div className="text-sm text-blue-600 dark:text-blue-400">
                  Consider maintaining a consistent sleep schedule, reducing screen time before bed, and creating a cool, dark sleep environment.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

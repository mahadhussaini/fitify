'use client'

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
import { sampleHealthMetrics, getHealthMetricsForRange, getHeartRateZones } from '@/data/health'
import { format, subDays } from 'date-fns'
import {
  HeartIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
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

export default function HeartRateMonitor() {
  const [timeframe, setTimeframe] = useState<'7d' | '30d'>('7d')

  const endDate = new Date()
  const startDate = timeframe === '7d' ? subDays(endDate, 7) : subDays(endDate, 30)
  const metrics = getHealthMetricsForRange(
    format(startDate, 'yyyy-MM-dd'),
    format(endDate, 'yyyy-MM-dd')
  )

  // Calculate heart rate zones
  const hrZones = getHeartRateZones()
  const userAge = 30 // This would come from user profile

  // Prepare chart data
  const chartData = {
    labels: metrics.map(m => format(new Date(m.date), 'MMM d')),
    datasets: [
      {
        label: 'Resting HR',
        data: metrics.map(m => m.heartRate?.resting || 0),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(239, 68, 68)',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        yAxisID: 'y'
      },
      {
        label: 'Max HR',
        data: metrics.map(m => m.heartRate?.max || 0),
        borderColor: 'rgb(245, 158, 11)',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        fill: false,
        tension: 0.4,
        pointBackgroundColor: 'rgb(245, 158, 11)',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        yAxisID: 'y'
      },
      {
        label: 'Target Resting HR',
        data: metrics.map(() => 60),
        borderColor: 'rgb(34, 197, 94)',
        borderDash: [5, 5],
        fill: false,
        pointRadius: 0,
        yAxisID: 'y'
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        display: true,
        position: 'top' as const
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        callbacks: {
          afterBody: (context: any) => {
            const index = context[0].dataIndex
            const metric = metrics[index]
            if (metric?.heartRate?.zones) {
              return [
                `Fat Burn: ${metric.heartRate.zones.fatBurn.time} min`,
                `Cardio: ${metric.heartRate.zones.cardio.time} min`,
                `Peak: ${metric.heartRate.zones.peak.time} min`
              ]
            }
            return []
          }
        }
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
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        title: {
          display: true,
          text: 'BPM'
        },
        grid: {
          color: 'rgba(107, 114, 128, 0.1)',
        },
        border: {
          display: false,
        },
        min: 40,
        max: 200
      }
    }
  }

  const avgRestingHR = Math.round(
    metrics.reduce((sum, m) => sum + (m.heartRate?.resting || 0), 0) / metrics.length
  )
  const avgMaxHR = Math.round(
    metrics.reduce((sum, m) => sum + (m.heartRate?.max || 0), 0) / metrics.length
  )

  const latest = metrics[metrics.length - 1]
  const previous = metrics[metrics.length - 2]

  const restingHRTrend = latest?.heartRate?.resting && previous?.heartRate?.resting
    ? latest.heartRate.resting - previous.heartRate.resting
    : 0

  const hrVariability = metrics.length > 1
    ? Math.round(metrics.reduce((sum, m) => sum + (m.heartRate?.resting || 0), 0) / metrics.length)
    : 0

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Heart Rate Monitor
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Track your heart rate patterns and cardiovascular health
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
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">
            {avgRestingHR}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Avg Resting HR</div>
          <div className="flex items-center justify-center mt-1">
            {restingHRTrend > 0 ? (
              <ArrowTrendingUpIcon className="w-4 h-4 text-red-500" />
            ) : restingHRTrend < 0 ? (
              <ArrowTrendingDownIcon className="w-4 h-4 text-green-500" />
            ) : null}
            <span className={`text-xs ml-1 ${
              restingHRTrend > 0 ? 'text-red-500' : restingHRTrend < 0 ? 'text-green-500' : 'text-gray-500'
            }`}>
              {restingHRTrend !== 0 && `${Math.abs(restingHRTrend)} bpm`}
            </span>
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
            {avgMaxHR}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Avg Max HR</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            Target: {hrZones.peak.max} bpm
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {hrVariability}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">HR Variability</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            bpm range
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {hrZones.fatBurn.max}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Fat Burn Zone</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            {hrZones.fatBurn.min}-{hrZones.fatBurn.max} bpm
          </div>
        </div>
      </div>

      {/* Heart Rate Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Heart Rate Trends
        </h3>
        <div className="h-80">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Heart Rate Zones */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Heart Rate Zones (Age {userAge})
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <div>
                <div className="font-medium text-green-800 dark:text-green-200">Fat Burn Zone</div>
                <div className="text-sm text-green-600 dark:text-green-400">
                  {hrZones.fatBurn.min}-{hrZones.fatBurn.max} bpm • 50-69% max HR
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-green-800 dark:text-green-200">
                {latest?.heartRate?.zones?.fatBurn.time || 0} min
              </div>
              <div className="text-xs text-green-600 dark:text-green-400">today</div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <div>
                <div className="font-medium text-yellow-800 dark:text-yellow-200">Cardio Zone</div>
                <div className="text-sm text-yellow-600 dark:text-yellow-400">
                  {hrZones.cardio.min}-{hrZones.cardio.max} bpm • 70-84% max HR
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                {latest?.heartRate?.zones?.cardio.time || 0} min
              </div>
              <div className="text-xs text-yellow-600 dark:text-yellow-400">today</div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <div>
                <div className="font-medium text-red-800 dark:text-red-200">Peak Zone</div>
                <div className="text-sm text-red-600 dark:text-red-400">
                  {hrZones.peak.min}+ bpm • 85%+ max HR
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-red-800 dark:text-red-200">
                {latest?.heartRate?.zones?.peak.time || 0} min
              </div>
              <div className="text-xs text-red-600 dark:text-red-400">today</div>
            </div>
          </div>
        </div>
      </div>

      {/* Health Insights */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Heart Rate Insights
        </h3>
        <div className="space-y-3">
          {avgRestingHR < 60 ? (
            <div className="flex items-start space-x-3 p-3 bg-green-50 dark:bg-green-900 rounded-lg">
              <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <div className="font-medium text-green-800 dark:text-green-200">
                  Excellent Resting Heart Rate
                </div>
                <div className="text-sm text-green-600 dark:text-green-400">
                  Your resting HR of {avgRestingHR} bpm indicates good cardiovascular fitness.
                </div>
              </div>
            </div>
          ) : avgRestingHR > 80 ? (
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
              <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <div className="font-medium text-yellow-800 dark:text-yellow-200">
                  Elevated Resting Heart Rate
                </div>
                <div className="text-sm text-yellow-600 dark:text-yellow-400">
                  Consider consulting a healthcare provider about your resting HR of {avgRestingHR} bpm.
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-start space-x-3 p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
              <HeartIcon className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <div className="font-medium text-blue-800 dark:text-blue-200">
                  Good Cardiovascular Health
                </div>
                <div className="text-sm text-blue-600 dark:text-blue-400">
                  Your heart rate patterns indicate healthy cardiovascular function.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

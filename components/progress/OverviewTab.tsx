'use client'

import React from 'react'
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
import { progressStats, getProgressDataForChart, getLatestWeight, getLatestMeasurements } from '@/data/progress'
import { format } from 'date-fns'
import {
  ScaleIcon,
  FireIcon,
  CalendarDaysIcon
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

export default function OverviewTab() {
  const weightData = getProgressDataForChart('weight')
  const latestWeight = getLatestWeight()
  const latestMeasurements = getLatestMeasurements()

  const weightChartData = {
    labels: weightData.map(d => format(new Date(d.date), 'MMM d')),
    datasets: [
      {
        label: 'Weight (lbs)',
        data: weightData.map(d => d.value),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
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
      },
    },
  }

  const stats = [
    {
      name: 'Current Weight',
      value: latestWeight ? `${latestWeight.value} lbs` : 'Not logged',
      change: progressStats.weightChange,
      icon: ScaleIcon,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900'
    },
    {
      name: 'Total Entries',
      value: progressStats.totalEntries,
      change: null,
      icon: CalendarDaysIcon,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900'
    },
    {
      name: 'Longest Streak',
      value: `${progressStats.longestStreak} days`,
      change: null,
      icon: FireIcon,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-100 dark:bg-orange-900'
    },
    {
      name: 'Measurements',
      value: latestMeasurements.length,
      change: null,
      icon: () => <span className="text-2xl">📏</span>,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                {typeof stat.icon === 'function' ? (
                  <stat.icon />
                ) : (
                  React.createElement(stat.icon, { className: `w-6 h-6 ${stat.color}` })
                )}
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.name}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
                {stat.change !== null && (
                  <p className={`text-sm flex items-center ${
                    stat.change > 0 ? 'text-red-600' : 'text-green-600'
                  }`}>
                    <span className="mr-1">
                      {stat.change > 0 ? '📈' : '📉'}
                    </span>
                    {Math.abs(stat.change)} lbs
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Weight Progress Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Weight Progress
          </h3>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Last 4 weeks
          </div>
        </div>
        <div className="h-64">
          <Line data={weightChartData} options={chartOptions} />
        </div>
      </div>

      {/* Recent Measurements */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Latest Body Measurements
        </h3>
        {latestMeasurements.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {latestMeasurements.map((measurement) => (
              <div key={measurement.id} className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {measurement.value}"
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                  {measurement.bodyPart}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-500">
                  {format(new Date(measurement.date), 'MMM d')}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-400 dark:bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-xl">📏</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              No body measurements recorded yet
            </p>
          </div>
        )}
      </div>

      {/* Progress Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Weekly Summary
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Consistency</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {progressStats.consistencyScore}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-primary-500 h-2 rounded-full"
                style={{ width: `${progressStats.consistencyScore}%` }}
              />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Workouts</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {progressStats.totalWorkouts} this month
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Goals Progress
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600 dark:text-gray-400">Weight Goal</span>
                <span className="text-sm text-gray-900 dark:text-white">175 lbs</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full w-full" />
              </div>
              <div className="text-xs text-green-600 dark:text-green-400 mt-1">
                Goal achieved! 🎉
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600 dark:text-gray-400">Monthly Workouts</span>
                <span className="text-sm text-gray-900 dark:text-white">20</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-primary-500 h-2 rounded-full" style={{ width: '90%' }} />
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                18/20 completed
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

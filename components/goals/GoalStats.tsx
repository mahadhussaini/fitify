'use client'

import { sampleGoals, calculateGoalProgress } from '@/data/goals'
import { Bar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js'
import {
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  TrophyIcon
} from '@heroicons/react/24/outline'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

export default function GoalStats() {
  const totalGoals = sampleGoals.length
  const completedGoals = sampleGoals.filter(g => g.status === 'completed').length
  const activeGoals = sampleGoals.filter(g => g.status === 'active').length
  const overdueGoals = sampleGoals.filter(g => g.status === 'active' && new Date(g.targetDate) < new Date()).length

  const completionRate = totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0
  const averageProgress = Math.round(
    sampleGoals.reduce((sum, goal) => sum + calculateGoalProgress(goal), 0) / totalGoals
  )

  // Category distribution
  const categoryStats = sampleGoals.reduce((acc, goal) => {
    acc[goal.category] = (acc[goal.category] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const categoryData = {
    labels: Object.keys(categoryStats),
    datasets: [
      {
        data: Object.values(categoryStats),
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(147, 51, 234, 0.8)',
          'rgba(6, 182, 212, 0.8)',
          'rgba(236, 72, 153, 0.8)'
        ],
        borderWidth: 2,
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(16, 185, 129, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(147, 51, 234, 1)',
          'rgba(6, 182, 212, 1)',
          'rgba(236, 72, 153, 1)'
        ]
      }
    ]
  }

  // Progress distribution
  const progressRanges = {
    '0-25%': sampleGoals.filter(g => calculateGoalProgress(g) <= 25).length,
    '26-50%': sampleGoals.filter(g => calculateGoalProgress(g) > 25 && calculateGoalProgress(g) <= 50).length,
    '51-75%': sampleGoals.filter(g => calculateGoalProgress(g) > 50 && calculateGoalProgress(g) <= 75).length,
    '76-100%': sampleGoals.filter(g => calculateGoalProgress(g) > 75).length
  }

  const progressData = {
    labels: Object.keys(progressRanges),
    datasets: [
      {
        label: 'Goals',
        data: Object.values(progressRanges),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgba(59, 130, 246, 1)',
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
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  }

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true
        }
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{totalGoals}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Goals</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">{completedGoals}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{activeGoals}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Active</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">{overdueGoals}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Overdue</div>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Goal Completion Rate
          </h3>
          <div className="flex items-center justify-center mb-4">
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray={`${completionRate}, 100`}
                  className="text-gray-200 dark:text-gray-700"
                />
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray={`${completionRate}, 100`}
                  className="text-green-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                  {completionRate}%
                </span>
              </div>
            </div>
          </div>
          <p className="text-center text-gray-600 dark:text-gray-400">
            {completedGoals} of {totalGoals} goals completed
          </p>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Average Progress
          </h3>
          <div className="flex items-center justify-center mb-4">
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray={`${averageProgress}, 100`}
                  className="text-gray-200 dark:text-gray-700"
                />
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray={`${averageProgress}, 100`}
                  className="text-primary-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                  {averageProgress}%
                </span>
              </div>
            </div>
          </div>
          <p className="text-center text-gray-600 dark:text-gray-400">
            Across all active goals
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Goals by Category
          </h3>
          <div className="h-64">
            <Doughnut data={categoryData} options={pieOptions} />
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Progress Distribution
          </h3>
          <div className="h-64">
            <Bar data={progressData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Goal Status Summary */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Goal Status Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3 p-4 bg-green-50 dark:bg-green-900 rounded-lg">
            <CheckCircleIcon className="w-8 h-8 text-green-600" />
            <div>
              <div className="font-medium text-green-800 dark:text-green-200">
                Completed Goals
              </div>
              <div className="text-sm text-green-600 dark:text-green-400">
                {completedGoals} goals achieved
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
            <ClockIcon className="w-8 h-8 text-blue-600" />
            <div>
              <div className="font-medium text-blue-800 dark:text-blue-200">
                Active Goals
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-400">
                {activeGoals} goals in progress
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 bg-red-50 dark:bg-red-900 rounded-lg">
            <ExclamationTriangleIcon className="w-8 h-8 text-red-600" />
            <div>
              <div className="font-medium text-red-800 dark:text-red-200">
                Overdue Goals
              </div>
              <div className="text-sm text-red-600 dark:text-red-400">
                {overdueGoals} goals need attention
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Stats */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Achievement Highlights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
            <TrophyIcon className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <div className="font-medium text-yellow-800 dark:text-yellow-200">
              Most Productive Month
            </div>
            <div className="text-sm text-yellow-600 dark:text-yellow-400">
              January - 3 goals completed
            </div>
          </div>

          <div className="text-center p-4 bg-purple-50 dark:bg-purple-900 rounded-lg">
            <TrophyIcon className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="font-medium text-purple-800 dark:text-purple-200">
              Longest Streak
            </div>
            <div className="text-sm text-purple-600 dark:text-purple-400">
              12 consecutive days
            </div>
          </div>

          <div className="text-center p-4 bg-green-50 dark:bg-green-900 rounded-lg">
            <TrophyIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="font-medium text-green-800 dark:text-green-200">
              Fastest Goal Completion
            </div>
            <div className="text-sm text-green-600 dark:text-green-400">
              2 weeks - "7-day workout streak"
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

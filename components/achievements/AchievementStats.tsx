'use client'

import { getUserAchievements, getLockedAchievements, getTotalXPEarned, getAchievementCategories } from '@/data/achievements'
import { Pie, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js'

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
)

export default function AchievementStats() {
  const unlockedAchievements = getUserAchievements()
  const lockedAchievements = getLockedAchievements()
  const totalXP = getTotalXPEarned()
  const categories = getAchievementCategories()

  // Pie chart data for achievement categories
  const categoryData = {
    labels: categories.slice(1).map(cat => cat.name),
    datasets: [
      {
        data: categories.slice(1).map(cat => cat.unlocked),
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(147, 51, 234, 0.8)'
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(147, 51, 234, 1)'
        ],
        borderWidth: 2,
      },
    ],
  }

  // Bar chart data for XP by category
  const xpByCategory = categories.slice(1).map(cat => {
    const categoryAchievements = unlockedAchievements.filter(a => a.category === cat.id)
    return categoryAchievements.reduce((sum, achievement) => sum + achievement.xpReward, 0)
  })

  const xpData = {
    labels: categories.slice(1).map(cat => cat.name),
    datasets: [
      {
        label: 'XP Earned',
        data: xpByCategory,
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 1,
        borderRadius: 4,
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
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(107, 114, 128, 0.1)',
        },
        border: {
          display: false,
        },
      },
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
      },
    },
  }

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
      },
    },
  }

  const stats = [
    {
      label: 'Total Achievements',
      value: unlockedAchievements.length + lockedAchievements.length,
      unlocked: unlockedAchievements.length,
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      label: 'Completion Rate',
      value: `${Math.round((unlockedAchievements.length / (unlockedAchievements.length + lockedAchievements.length)) * 100)}%`,
      unlocked: null,
      color: 'text-green-600 dark:text-green-400'
    },
    {
      label: 'Total XP Earned',
      value: totalXP.toLocaleString(),
      unlocked: null,
      color: 'text-yellow-600 dark:text-yellow-400'
    },
    {
      label: 'Average XP per Achievement',
      value: Math.round(totalXP / unlockedAchievements.length),
      unlocked: null,
      color: 'text-purple-600 dark:text-purple-400'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="card text-center">
            <div className={`text-3xl font-bold ${stat.color} mb-1`}>
              {stat.value}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {stat.label}
            </div>
            {stat.unlocked !== null && (
              <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                {stat.unlocked} unlocked
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Achievements by Category
          </h3>
          <div className="h-64">
            <Pie data={categoryData} options={pieOptions} />
          </div>
        </div>

        {/* XP by Category */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            XP Earned by Category
          </h3>
          <div className="h-64">
            <Bar data={xpData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Category Breakdown
        </h3>
        <div className="space-y-4">
          {categories.slice(1).map((category) => {
            const categoryAchievements = unlockedAchievements.filter(a => a.category === category.id)
            const categoryXP = categoryAchievements.reduce((sum, achievement) => sum + achievement.xpReward, 0)
            const completionRate = Math.round((category.unlocked / category.count) * 100)

            return (
              <div key={category.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="text-2xl">
                    {category.id === 'workout' && '💪'}
                    {category.id === 'streak' && '🔥'}
                    {category.id === 'progress' && '📈'}
                    {category.id === 'social' && '🤝'}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {category.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {category.unlocked} of {category.count} unlocked
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-gray-900 dark:text-white">
                    {categoryXP} XP
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {completionRate}% complete
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Achievement Rarity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Achievement Rarity
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400">Common (0-100 XP)</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {unlockedAchievements.filter(a => a.xpReward <= 100).length} achievements
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400">Rare (101-250 XP)</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {unlockedAchievements.filter(a => a.xpReward > 100 && a.xpReward <= 250).length} achievements
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400">Epic (251-400 XP)</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {unlockedAchievements.filter(a => a.xpReward > 250 && a.xpReward <= 400).length} achievements
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400">Legendary (400+ XP)</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {unlockedAchievements.filter(a => a.xpReward > 400).length} achievements
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

'use client'

import { formatDate } from '@/lib/utils'

export default function DashboardHeader() {
  const today = new Date()

  const getGreeting = () => {
    const hour = today.getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="card">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex-1">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            {getGreeting()}, Fitify User! 👋
          </h1>
          <p className="mt-1 text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Today is {formatDate(today)} • Ready for your workout?
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
          {/* Streak indicator */}
          <div className="flex items-center space-x-2 bg-orange-100 dark:bg-orange-900 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg">
            <span className="text-orange-600 dark:text-orange-400">🔥</span>
            <span className="text-xs sm:text-sm font-medium text-orange-800 dark:text-orange-200">
              7 day streak
            </span>
          </div>

          {/* Level indicator */}
          <div className="flex items-center space-x-2 bg-purple-100 dark:bg-purple-900 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg">
            <span className="text-purple-600 dark:text-purple-400">⭐</span>
            <span className="text-xs sm:text-sm font-medium text-purple-800 dark:text-purple-200">
              Level 5
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

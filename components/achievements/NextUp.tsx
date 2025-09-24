'use client'

import { getNextAchievement, calculateProgress } from '@/data/achievements'

export default function NextUp() {
  const nextAchievement = getNextAchievement()
  const progress = nextAchievement ? calculateProgress(nextAchievement) : 0

  if (!nextAchievement) {
    return (
      <div className="card bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900 dark:to-pink-900">
        <div className="text-center">
          <div className="text-4xl mb-4">🎉</div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            All Achievements Unlocked!
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            You've accomplished everything! Keep up the great work.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="card bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900 dark:to-orange-900">
      <div className="flex items-center space-x-4">
        <div className="text-4xl">{nextAchievement.icon}</div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Next Up: {nextAchievement.name}
            </h3>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {progress}/{nextAchievement.requirement}
            </span>
          </div>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            {nextAchievement.description}
          </p>
          <div className="w-full bg-yellow-200 dark:bg-yellow-700 rounded-full h-2">
            <div
              className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(progress / nextAchievement.requirement) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {Math.round((progress / nextAchievement.requirement) * 100)}% complete
            </span>
            <span className="text-sm font-medium text-yellow-700 dark:text-yellow-300">
              +{nextAchievement.xpReward} XP
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

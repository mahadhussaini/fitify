'use client'

import { useState } from 'react'
import { achievementsData, getAchievementCategories, calculateProgress } from '@/data/achievements'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'
import {
  CheckCircleIcon,
  LockClosedIcon,
  EyeIcon
} from '@heroicons/react/24/outline'
import { CheckCircleIcon as CheckCircleIconSolid } from '@heroicons/react/24/solid'

export default function AchievementGrid() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const categories = getAchievementCategories()

  const filteredAchievements = achievementsData.filter(achievement =>
    selectedCategory === 'all' || achievement.category === selectedCategory
  )

  const getCategoryColor = (category: string) => {
    const colors = {
      workout: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
      streak: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
      progress: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
      social: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200'
  }

  return (
    <div className="space-y-6">
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
              selectedCategory === category.id
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            )}
          >
            {category.name} ({category.unlocked}/{category.count})
          </button>
        ))}
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAchievements.map((achievement) => {
          const isUnlocked = !!achievement.unlockedAt
          const progress = calculateProgress(achievement)

          return (
            <div
              key={achievement.id}
              className={cn(
                'card transition-all duration-300 hover:shadow-lg',
                isUnlocked
                  ? 'border-green-200 dark:border-green-700 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900 dark:to-emerald-900'
                  : 'border-gray-200 dark:border-gray-700 opacity-75 hover:opacity-100'
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={cn(
                  'text-3xl p-2 rounded-lg',
                  isUnlocked
                    ? 'bg-green-100 dark:bg-green-800'
                    : 'bg-gray-100 dark:bg-gray-700'
                )}>
                  {achievement.icon}
                </div>
                <div className="flex items-center space-x-2">
                  {isUnlocked ? (
                    <CheckCircleIconSolid className="w-6 h-6 text-green-600 dark:text-green-400" />
                  ) : (
                    <LockClosedIcon className="w-6 h-6 text-gray-400 dark:text-gray-500" />
                  )}
                </div>
              </div>

              <div className="mb-3">
                <h3 className={cn(
                  'font-semibold mb-1',
                  isUnlocked ? 'text-green-800 dark:text-green-200' : 'text-gray-900 dark:text-white'
                )}>
                  {achievement.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {achievement.description}
                </p>
              </div>

              {/* Progress Bar for Locked Achievements */}
              {!isUnlocked && progress > 0 && (
                <div className="mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      Progress
                    </span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      {progress}/{achievement.requirement}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(progress / achievement.requirement) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className={cn(
                  'px-2 py-1 text-xs rounded-full',
                  getCategoryColor(achievement.category)
                )}>
                  {achievement.category}
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
                    +{achievement.xpReward} XP
                  </span>
                  {isUnlocked && (
                    <EyeIcon className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                  )}
                </div>
              </div>

              {isUnlocked && achievement.unlockedAt && (
                <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                  Unlocked on {format(new Date(achievement.unlockedAt), 'MMM d, yyyy')}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {filteredAchievements.length === 0 && (
        <div className="text-center py-12">
          <LockClosedIcon className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No achievements found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try selecting a different category
          </p>
        </div>
      )}
    </div>
  )
}

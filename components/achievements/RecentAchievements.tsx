'use client'

import { getRecentAchievements } from '@/data/achievements'
import { format, formatDistanceToNow } from 'date-fns'

export default function RecentAchievements() {
  const recentAchievements = getRecentAchievements(10)

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Recent Achievements
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Your latest unlocked achievements and milestones
        </p>
      </div>

      {recentAchievements.length > 0 ? (
        <div className="space-y-4">
          {recentAchievements.map((achievement) => (
            <div
              key={achievement.id}
              className="card border-l-4 border-l-green-500 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900 dark:to-emerald-900"
            >
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{achievement.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                      {achievement.name}
                    </h3>
                    <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                      +{achievement.xpReward} XP
                    </span>
                  </div>
                  <p className="text-green-700 dark:text-green-300 mb-2">
                    {achievement.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      achievement.category === 'workout'
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                        : achievement.category === 'streak'
                          ? 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200'
                          : achievement.category === 'progress'
                            ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                            : 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
                    }`}>
                      {achievement.category}
                    </span>
                    <span className="text-xs text-green-600 dark:text-green-400">
                      {achievement.unlockedAt && formatDistanceToNow(new Date(achievement.unlockedAt), { addSuffix: true })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🏆</div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No achievements yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Start working out to unlock your first achievement!
          </p>
        </div>
      )}

      {/* Achievement Timeline */}
      {recentAchievements.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Achievement Timeline
          </h3>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-green-200 dark:bg-green-700"></div>
            <div className="space-y-4">
              {recentAchievements.slice(0, 5).map((achievement, index) => (
                <div key={achievement.id} className="flex items-center space-x-4 relative">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center z-10">
                    <span className="text-white text-sm">{achievement.icon}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {achievement.name}
                      </h4>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {achievement.unlockedAt && format(new Date(achievement.unlockedAt), 'MMM d')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

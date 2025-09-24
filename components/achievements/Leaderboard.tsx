'use client'

import { useState } from 'react'
import {
  TrophyIcon,
  StarIcon
} from '@heroicons/react/24/outline'
import { TrophyIcon as TrophyIconSolid } from '@heroicons/react/24/solid'

// Mock leaderboard data
const leaderboardData = [
  {
    id: '1',
    name: 'Alex Johnson',
    avatar: 'AJ',
    xp: 2450,
    level: 8,
    achievements: 24,
    streak: 45,
    isCurrentUser: true
  },
  {
    id: '2',
    name: 'Sarah Chen',
    avatar: 'SC',
    xp: 2890,
    level: 9,
    achievements: 28,
    streak: 32
  },
  {
    id: '3',
    name: 'Mike Rodriguez',
    avatar: 'MR',
    xp: 1920,
    level: 6,
    achievements: 19,
    streak: 28
  },
  {
    id: '4',
    name: 'Emma Wilson',
    avatar: 'EW',
    xp: 1750,
    level: 5,
    achievements: 16,
    streak: 21
  },
  {
    id: '5',
    name: 'David Kim',
    avatar: 'DK',
    xp: 1680,
    level: 5,
    achievements: 15,
    streak: 18
  },
  {
    id: '6',
    name: 'Lisa Park',
    avatar: 'LP',
    xp: 1520,
    level: 4,
    achievements: 13,
    streak: 15
  },
  {
    id: '7',
    name: 'Tom Anderson',
    avatar: 'TA',
    xp: 1380,
    level: 4,
    achievements: 11,
    streak: 12
  },
  {
    id: '8',
    name: 'Rachel Green',
    avatar: 'RG',
    xp: 1240,
    level: 3,
    achievements: 9,
    streak: 8
  }
]

export default function Leaderboard() {
  const [timeframe, setTimeframe] = useState<'weekly' | 'monthly' | 'all-time'>('monthly')
  const currentUser = leaderboardData.find(user => user.isCurrentUser)
  const currentUserRank = leaderboardData.findIndex(user => user.isCurrentUser) + 1

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <TrophyIconSolid className="w-6 h-6 text-yellow-500" />
      case 2:
        return <div className="w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center text-xs font-bold text-white">2</div>
      case 3:
        return <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center text-xs font-bold text-white">3</div>
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-sm font-bold text-gray-500">#{rank}</span>
    }
  }

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800'
      case 2:
        return 'bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800'
      case 3:
        return 'bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-900 dark:to-amber-800'
      default:
        return ''
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Leaderboard
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          See how you stack up against other fitness enthusiasts
        </p>
      </div>

      {/* Timeframe Selector */}
      <div className="flex justify-center">
        <div className="flex space-x-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          {['weekly', 'monthly', 'all-time'].map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period as any)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors capitalize ${
                timeframe === period
                  ? 'bg-white dark:bg-gray-700 text-primary-700 dark:text-primary-300 shadow'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {period.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Current User Highlight */}
      {currentUser && (
        <div className={`card ${getRankBg(currentUserRank)} border-2 ${
          currentUserRank <= 3 ? 'border-yellow-300 dark:border-yellow-600' : 'border-primary-300 dark:border-primary-600'
        }`}>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {getRankIcon(currentUserRank)}
              <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">
                  {currentUser.avatar}
                </span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {currentUser.name} (You)
                </h3>
                <span className="px-2 py-1 text-xs bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full">
                  Level {currentUser.level}
                </span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                <span>{currentUser.xp.toLocaleString()} XP</span>
                <span>{currentUser.achievements} achievements</span>
                <span>{currentUser.streak} day streak</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard List */}
      <div className="space-y-2">
        {leaderboardData.map((user, index) => {
          const rank = index + 1
          const isCurrentUser = user.isCurrentUser

          return (
            <div
              key={user.id}
              className={`card transition-all ${
                isCurrentUser
                  ? 'ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-900'
                  : rank <= 3
                    ? getRankBg(rank)
                    : ''
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 w-16">
                  {getRankIcon(rank)}
                  {!isCurrentUser && (
                    <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                      <span className="text-gray-700 dark:text-gray-300 font-medium text-sm">
                        {user.avatar}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className={`font-semibold ${isCurrentUser ? 'text-primary-700 dark:text-primary-300' : 'text-gray-900 dark:text-white'}`}>
                      {user.name} {isCurrentUser && '(You)'}
                    </h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      isCurrentUser
                        ? 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}>
                      Level {user.level}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                    <span>{user.xp.toLocaleString()} XP</span>
                    <span>{user.achievements} achievements</span>
                    <span>{user.streak} day streak</span>
                  </div>
                </div>

                {rank <= 3 && !isCurrentUser && (
                  <div className="flex-shrink-0">
                    <StarIcon className="w-5 h-5 text-yellow-500" />
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-1">
            #{currentUserRank}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Your Rank
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">
            {currentUser?.xp.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Your XP
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">
            {Math.round((currentUserRank / leaderboardData.length) * 100)}%
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Percentile
          </div>
        </div>
      </div>

      {/* Encouragement */}
      <div className="card bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900">
        <div className="text-center">
          <TrophyIcon className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Keep Climbing!
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Every workout brings you closer to the top. Stay consistent and you'll reach new heights!
          </p>
        </div>
      </div>
    </div>
  )
}

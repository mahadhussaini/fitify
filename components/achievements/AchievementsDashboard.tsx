'use client'

import { useState } from 'react'
import { Tab } from '@headlessui/react'
import { cn } from '@/lib/utils'
import AchievementGrid from './AchievementGrid'
import AchievementStats from './AchievementStats'
import RecentAchievements from './RecentAchievements'
import NextUp from './NextUp'
import Leaderboard from './Leaderboard'
import {
  TrophyIcon,
  ChartBarIcon,
  ClockIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline'

export default function AchievementsDashboard() {
  const [selectedTab, setSelectedTab] = useState(0)

  const tabs = [
    { name: 'All Achievements', icon: TrophyIcon },
    { name: 'Stats', icon: ChartBarIcon },
    { name: 'Recent', icon: ClockIcon },
    { name: 'Leaderboard', icon: UserGroupIcon }
  ]

  return (
    <div className="space-y-6">
      {/* Achievement Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-3xl mb-2">🏆</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">8</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Unlocked</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl mb-2">⭐</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">1,050</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">XP Earned</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl mb-2">🔥</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">12</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Day Streak</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl mb-2">📈</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">3</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Level</div>
        </div>
      </div>

      {/* Next Achievement */}
      <NextUp />

      <Tab.Group selectedIndex={selectedTab} onChange={setSelectedTab}>
        <Tab.List className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          {tabs.map((tab, index) => (
            <Tab
              key={index}
              className={({ selected }) =>
                cn(
                  'flex items-center space-x-2 w-full py-2.5 px-4 text-sm font-medium leading-5 rounded-md transition-all',
                  selected
                    ? 'bg-white dark:bg-gray-700 text-primary-700 dark:text-primary-300 shadow'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-600'
                )
              }
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.name}</span>
            </Tab>
          ))}
        </Tab.List>

        <Tab.Panels className="mt-6">
          <Tab.Panel>
            <AchievementGrid />
          </Tab.Panel>
          <Tab.Panel>
            <AchievementStats />
          </Tab.Panel>
          <Tab.Panel>
            <RecentAchievements />
          </Tab.Panel>
          <Tab.Panel>
            <Leaderboard />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  )
}

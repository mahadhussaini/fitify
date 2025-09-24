'use client'

import { useState } from 'react'
import { Tab } from '@headlessui/react'
import { cn } from '@/lib/utils'
import TodayOverview from './TodayOverview'
import StepsTracker from './StepsTracker'
import HeartRateMonitor from './HeartRateMonitor'
import SleepTracker from './SleepTracker'
import HealthInsights from './HealthInsights'
import {
  ChartBarIcon,
  MapPinIcon,
  HeartIcon,
  MoonIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline'

export default function HealthDashboard() {
  const [selectedTab, setSelectedTab] = useState(0)

  const tabs = [
    { name: 'Today', icon: ChartBarIcon },
    { name: 'Steps', icon: MapPinIcon },
    { name: 'Heart Rate', icon: HeartIcon },
    { name: 'Sleep', icon: MoonIcon },
    { name: 'Insights', icon: LightBulbIcon }
  ]

  return (
    <div className="space-y-6">
      {/* Today's Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">12,450</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Steps Today</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">10K goal</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">58</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Resting HR</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">bpm</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">7.5h</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Sleep</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">8h goal</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">67</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Active Min</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">Today</div>
        </div>
      </div>

      {/* Health Score */}
      <div className="card bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900 dark:to-emerald-900">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
              Health Score
            </h3>
            <p className="text-green-600 dark:text-green-400">
              Your overall health metrics are looking great today!
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-green-600 dark:text-green-400">85</div>
            <div className="text-sm text-green-600 dark:text-green-400">/100</div>
          </div>
        </div>
        <div className="mt-4 w-full bg-green-200 dark:bg-green-700 rounded-full h-2">
          <div className="bg-green-500 h-2 rounded-full w-4/5"></div>
        </div>
      </div>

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
            <TodayOverview />
          </Tab.Panel>
          <Tab.Panel>
            <StepsTracker />
          </Tab.Panel>
          <Tab.Panel>
            <HeartRateMonitor />
          </Tab.Panel>
          <Tab.Panel>
            <SleepTracker />
          </Tab.Panel>
          <Tab.Panel>
            <HealthInsights />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  )
}

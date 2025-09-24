'use client'

import { useState } from 'react'
import { Tab } from '@headlessui/react'
import { cn } from '@/lib/utils'
import ActiveGoals from './ActiveGoals'
import GoalTemplates from './GoalTemplates'
import CreateGoal from './CreateGoal'
import GoalStats from './GoalStats'
import {
  TagIcon,
  DocumentIcon,
  PlusIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

export default function GoalsDashboard() {
  const [selectedTab, setSelectedTab] = useState(0)

  const tabs = [
    { name: 'My Goals', icon: TagIcon },
    { name: 'Templates', icon: DocumentIcon },
    { name: 'Create Goal', icon: PlusIcon },
    { name: 'Stats', icon: ChartBarIcon }
  ]

  return (
    <div className="space-y-6">
      {/* Goal Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">2</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Active Goals</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">5</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Milestones Hit</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">68%</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Avg Progress</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">1</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Completed Goals</div>
        </div>
      </div>

      {/* Upcoming Milestones */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Upcoming Milestones
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
            <div>
              <div className="font-medium text-blue-800 dark:text-blue-200">3kg milestone</div>
              <div className="text-sm text-blue-600 dark:text-blue-400">Lose 5kg in 3 months</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-blue-800 dark:text-blue-200">2.3 / 3.0 kg</div>
              <div className="text-xs text-blue-600 dark:text-blue-400">77% complete</div>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900 rounded-lg">
            <div>
              <div className="font-medium text-green-800 dark:text-green-200">Halfway point</div>
              <div className="text-sm text-green-600 dark:text-green-400">150g Protein Daily</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-green-800 dark:text-green-200">12 / 15 days</div>
              <div className="text-xs text-green-600 dark:text-green-400">80% complete</div>
            </div>
          </div>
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
            <ActiveGoals />
          </Tab.Panel>
          <Tab.Panel>
            <GoalTemplates />
          </Tab.Panel>
          <Tab.Panel>
            <CreateGoal />
          </Tab.Panel>
          <Tab.Panel>
            <GoalStats />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  )
}

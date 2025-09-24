'use client'

import { useState } from 'react'
import { Tab } from '@headlessui/react'
import { cn } from '@/lib/utils'
import DailyLog from './DailyLog'
import FoodDatabase from './FoodDatabase'
import NutritionGoals from './NutritionGoals'
import NutritionStats from './NutritionStats'
import {
  CalendarIcon,
  BookOpenIcon,
  TagIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

export default function NutritionDashboard() {
  const [selectedTab, setSelectedTab] = useState(0)

  const tabs = [
    { name: 'Daily Log', icon: CalendarIcon },
    { name: 'Food Database', icon: BookOpenIcon },
    { name: 'Goals', icon: TagIcon },
    { name: 'Stats', icon: ChartBarIcon }
  ]

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">1,847</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Calories Today</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">2,200 goal</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">125g</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Protein</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">150g goal</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">210g</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Carbs</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">250g goal</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">65g</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Fat</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">70g goal</div>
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
            <DailyLog />
          </Tab.Panel>
          <Tab.Panel>
            <FoodDatabase />
          </Tab.Panel>
          <Tab.Panel>
            <NutritionGoals />
          </Tab.Panel>
          <Tab.Panel>
            <NutritionStats />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  )
}

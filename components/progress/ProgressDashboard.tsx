'use client'

import { useState } from 'react'
import { Tab } from '@headlessui/react'
import { cn } from '@/lib/utils'
import OverviewTab from './OverviewTab'
import WeightTab from './WeightTab'
import MeasurementsTab from './MeasurementsTab'
import PerformanceTab from './PerformanceTab'
import {
  ChartBarIcon,
  ScaleIcon
} from '@heroicons/react/24/outline'

// Temporary icon replacement for missing icons
const RulerIcon = () => <span className="text-2xl">📏</span>
const TrendingUpIcon = () => <span className="text-2xl">📈</span>

export default function ProgressDashboard() {
  const [selectedTab, setSelectedTab] = useState(0)

  const tabs = [
    { name: 'Overview', icon: ChartBarIcon },
    { name: 'Weight', icon: ScaleIcon },
    { name: 'Measurements', icon: RulerIcon },
    { name: 'Performance', icon: TrendingUpIcon }
  ]

  return (
    <div className="space-y-6">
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
            <OverviewTab />
          </Tab.Panel>
          <Tab.Panel>
            <WeightTab />
          </Tab.Panel>
          <Tab.Panel>
            <MeasurementsTab />
          </Tab.Panel>
          <Tab.Panel>
            <PerformanceTab />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  )
}

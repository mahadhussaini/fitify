'use client'

import Button from '@/components/ui/Button'
import {
  PlayIcon,
  CalendarIcon,
  ChartBarIcon,
  BookOpenIcon,
  PlusIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

export default function QuickActions() {
  const actions = [
    {
      title: 'Start Workout',
      description: 'Begin your next session',
      icon: PlayIcon,
      color: 'bg-green-500 hover:bg-green-600',
      onClick: () => window.location.href = '/workout'
    },
    {
      title: 'Log Meal',
      description: 'Track your nutrition',
      icon: PlusIcon,
      color: 'bg-blue-500 hover:bg-blue-600',
      onClick: () => window.location.href = '/nutrition'
    },
    {
      title: 'Schedule Workout',
      description: 'Plan your next session',
      icon: CalendarIcon,
      color: 'bg-purple-500 hover:bg-purple-600',
      onClick: () => window.location.href = '/planner'
    },
    {
      title: 'View Progress',
      description: 'Check your stats',
      icon: ChartBarIcon,
      color: 'bg-orange-500 hover:bg-orange-600',
      onClick: () => window.location.href = '/progress'
    }
  ]

  return (
    <div className="card">
      <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
        Quick Actions
      </h2>

      <div className="space-y-2 sm:space-y-3">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.onClick}
            className="w-full flex items-center p-2 sm:p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
          >
            <div className={`p-1.5 sm:p-2 rounded-lg text-white ${action.color} group-hover:scale-105 transition-transform`}>
              <action.icon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="ml-2 sm:ml-3 text-left flex-1 min-w-0">
              <p className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate">
                {action.title}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {action.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Featured Quick Workouts */}
      <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700">
        <h3 className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white mb-2 sm:mb-3">
          Quick Workouts
        </h3>
        <div className="space-y-1.5 sm:space-y-2">
          {[
            { name: '7-Minute Workout', duration: '7 min', type: 'HIIT' },
            { name: 'Morning Stretch', duration: '10 min', type: 'Flexibility' },
            { name: 'Core Blast', duration: '12 min', type: 'Strength' }
          ].map((workout, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-1.5 sm:p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate">
                  {workout.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {workout.type}
                </p>
              </div>
              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 ml-2">
                <ClockIcon className="w-3 h-3 mr-1 flex-shrink-0" />
                {workout.duration}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

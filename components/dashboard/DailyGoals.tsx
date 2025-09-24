'use client'

import { CheckCircleIcon, FireIcon, ClockIcon, ScaleIcon } from '@heroicons/react/24/outline'
import { CheckCircleIcon as CheckCircleIconSolid } from '@heroicons/react/24/solid'

export default function DailyGoals() {
  // Mock data - in a real app, this would come from your backend
  const goals = [
    {
      id: '1',
      type: 'workout',
      title: 'Complete workout',
      target: 1,
      current: 1,
      unit: 'workout',
      icon: CheckCircleIcon,
      completed: true,
      color: 'text-green-600 dark:text-green-400'
    },
    {
      id: '2',
      type: 'duration',
      title: 'Exercise time',
      target: 45,
      current: 30,
      unit: 'min',
      icon: ClockIcon,
      completed: false,
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      id: '3',
      type: 'calories',
      title: 'Calories burned',
      target: 300,
      current: 245,
      unit: 'cal',
      icon: FireIcon,
      completed: false,
      color: 'text-orange-600 dark:text-orange-400'
    },
    {
      id: '4',
      type: 'weight',
      title: 'Log weight',
      target: 1,
      current: 0,
      unit: 'entry',
      icon: ScaleIcon,
      completed: false,
      color: 'text-purple-600 dark:text-purple-400'
    }
  ]

  const getProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100)
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
        Daily Goals
      </h2>

      <div className="space-y-4">
        {goals.map((goal) => {
          const progress = getProgress(goal.current, goal.target)
          const IconComponent = goal.completed ? CheckCircleIconSolid : goal.icon

          return (
            <div key={goal.id} className="flex items-center space-x-3">
              <div className={`flex-shrink-0 ${goal.completed ? 'text-green-600 dark:text-green-400' : goal.color}`}>
                <IconComponent className="w-6 h-6" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className={`text-sm font-medium ${goal.completed ? 'text-green-600 dark:text-green-400 line-through' : 'text-gray-900 dark:text-white'}`}>
                    {goal.title}
                  </p>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {goal.current}/{goal.target} {goal.unit}
                  </span>
                </div>
                
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      goal.completed 
                        ? 'bg-green-500' 
                        : progress >= 80 
                          ? 'bg-yellow-500' 
                          : 'bg-primary-500'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Progress Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Today's Progress
          </span>
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            {goals.filter(g => g.completed).length}/{goals.length}
          </span>
        </div>
        <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-primary-500 to-purple-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${(goals.filter(g => g.completed).length / goals.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  )
}

'use client'

import { formatDate, formatTime } from '@/lib/utils'
import {
  CalendarDaysIcon,
  ClockIcon,
  FireIcon,
  TrophyIcon
} from '@heroicons/react/24/outline'

export default function RecentActivity() {
  // Mock data - in a real app, this would come from your backend
  const activities = [
    {
      id: '1',
      type: 'workout_completed',
      title: 'Completed Upper Body Strength',
      description: '8 exercises • 42 minutes',
      timestamp: '2024-01-15T10:30:00Z',
      icon: CalendarDaysIcon,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900'
    },
    {
      id: '2',
      type: 'achievement_unlocked',
      title: 'Achievement Unlocked!',
      description: 'Completed 5 workouts this week',
      timestamp: '2024-01-15T09:15:00Z',
      icon: TrophyIcon,
      color: 'text-yellow-600 dark:text-yellow-400',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900'
    },
    {
      id: '3',
      type: 'workout_scheduled',
      title: 'Workout Scheduled',
      description: 'Lower Body Strength • Tomorrow at 9:00 AM',
      timestamp: '2024-01-14T18:45:00Z',
      icon: ClockIcon,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900'
    },
    {
      id: '4',
      type: 'personal_record',
      title: 'New Personal Record!',
      description: 'Bench Press: 185 lbs (+10 lbs)',
      timestamp: '2024-01-14T11:20:00Z',
      icon: FireIcon,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-100 dark:bg-orange-900'
    },
    {
      id: '5',
      type: 'workout_completed',
      title: 'Completed Cardio Session',
      description: '30 minutes • 285 calories burned',
      timestamp: '2024-01-13T17:30:00Z',
      icon: CalendarDaysIcon,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900'
    }
  ]

  const getTimeAgo = (timestamp: string) => {
    const now = new Date()
    const past = new Date(timestamp)
    const diffInHours = Math.floor((now.getTime() - past.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) {
      return 'Just now'
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`
    } else {
      const diffInDays = Math.floor(diffInHours / 24)
      return `${diffInDays}d ago`
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Recent Activity
        </h2>
        <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
          View all
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className={`flex-shrink-0 p-2 rounded-lg ${activity.bgColor}`}>
              <activity.icon className={`w-4 h-4 ${activity.color}`} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {activity.title}
                </p>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {getTimeAgo(activity.timestamp)}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {activity.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Activity Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">12</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">This Week</p>
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">3</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Achievements</p>
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">2</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Records</p>
          </div>
        </div>
      </div>
    </div>
  )
}

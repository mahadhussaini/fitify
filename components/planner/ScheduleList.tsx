'use client'

import { useState } from 'react'
import { sampleSchedules } from '@/data/workouts'
import { format, isToday, isTomorrow, isPast, parseISO } from 'date-fns'
import Button from '@/components/ui/Button'
import {
  ClockIcon,
  CheckCircleIcon,
  PencilIcon,
  TrashIcon,
  BellIcon,
  BellSlashIcon
} from '@heroicons/react/24/outline'
import { CheckCircleIcon as CheckCircleIconSolid } from '@heroicons/react/24/solid'

export default function ScheduleList() {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed'>('all')

  const filteredSchedules = sampleSchedules.filter(schedule => {
    const scheduleDate = parseISO(schedule.scheduledDate)
    switch (filter) {
      case 'upcoming':
        return !schedule.completed && !isPast(scheduleDate)
      case 'completed':
        return schedule.completed
      default:
        return true
    }
  }).sort((a, b) => {
    const dateA = parseISO(a.scheduledDate)
    const dateB = parseISO(b.scheduledDate)
    return dateA.getTime() - dateB.getTime()
  })

  const getDateLabel = (dateString: string) => {
    const date = parseISO(dateString)
    if (isToday(date)) return 'Today'
    if (isTomorrow(date)) return 'Tomorrow'
    return format(date, 'MMM d, yyyy')
  }

  const getDateColor = (dateString: string, completed: boolean) => {
    if (completed) return 'text-green-600 dark:text-green-400'
    const date = parseISO(dateString)
    if (isPast(date) && !isToday(date)) return 'text-red-600 dark:text-red-400'
    return 'text-gray-900 dark:text-white'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Scheduled Workouts
        </h2>
        <div className="flex space-x-2">
          {['all', 'upcoming', 'completed'].map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType as any)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                filter === filterType
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Schedule List */}
      {filteredSchedules.length > 0 ? (
        <div className="space-y-4">
          {filteredSchedules.map((schedule) => (
            <div
              key={schedule.id}
              className={`card border-l-4 ${
                schedule.completed
                  ? 'border-l-green-500'
                  : isPast(parseISO(schedule.scheduledDate)) && !isToday(parseISO(schedule.scheduledDate))
                    ? 'border-l-red-500'
                    : 'border-l-primary-500'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {schedule.workout.name}
                    </h3>
                    {schedule.completed ? (
                      <CheckCircleIconSolid className="w-5 h-5 text-green-600 dark:text-green-400" />
                    ) : (
                      <ClockIcon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    )}
                  </div>

                  <div className="flex items-center space-x-4 mb-3">
                    <span className={`text-sm font-medium ${getDateColor(schedule.scheduledDate, schedule.completed)}`}>
                      {getDateLabel(schedule.scheduledDate)} at {schedule.scheduledTime}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {schedule.workout.estimatedDuration} min
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {schedule.workout.exercises.length} exercises
                    </span>
                  </div>

                  {schedule.notes && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {schedule.notes}
                    </p>
                  )}

                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      schedule.completed
                        ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                        : 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                    }`}>
                      {schedule.workout.category}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      schedule.completed
                        ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                        : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                    }`}>
                      {schedule.workout.difficulty}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col space-y-2 ml-4">
                  {!schedule.completed && (
                    <Button size="sm">
                      Start Workout
                    </Button>
                  )}
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <PencilIcon className="w-4 h-4" />
                    </button>
                    <button className={`p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 ${
                      schedule.remindMe
                        ? 'text-yellow-600 dark:text-yellow-400 hover:text-yellow-700'
                        : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                    }`}>
                      {schedule.remindMe ? (
                        <BellIcon className="w-4 h-4" />
                      ) : (
                        <BellSlashIcon className="w-4 h-4" />
                      )}
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <ClockIcon className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No {filter !== 'all' ? filter : ''} workouts found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {filter === 'upcoming'
              ? 'You have no upcoming workouts scheduled'
              : filter === 'completed'
                ? 'You haven\'t completed any workouts yet'
                : 'Start by scheduling your first workout'
            }
          </p>
          <Button>
            Schedule Workout
          </Button>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            {sampleSchedules.filter(s => !s.completed).length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Upcoming Workouts
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {sampleSchedules.filter(s => s.completed).length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Completed This Week
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {sampleSchedules.reduce((total, s) => total + s.workout.estimatedDuration, 0)}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Total Minutes Scheduled
          </div>
        </div>
      </div>
    </div>
  )
}

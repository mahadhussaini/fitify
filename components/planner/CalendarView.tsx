'use client'

import { useState } from 'react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'
import { sampleSchedules } from '@/data/workouts'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export default function CalendarView() {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const previousMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1))
  }

  const nextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1))
  }

  const getScheduledWorkouts = (date: Date) => {
    return sampleSchedules.filter(schedule =>
      isSameDay(new Date(schedule.scheduledDate), date)
    )
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="space-y-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Workout Calendar
        </h2>
        <div className="flex items-center space-x-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={previousMonth}
            leftIcon={<ChevronLeftIcon className="w-4 h-4" />}
          >
            Previous
          </Button>
          <span className="text-lg font-semibold text-gray-900 dark:text-white min-w-[200px] text-center">
            {format(currentMonth, 'MMMM yyyy')}
          </span>
          <Button
            variant="secondary"
            size="sm"
            onClick={nextMonth}
            rightIcon={<ChevronRightIcon className="w-4 h-4" />}
          >
            Next
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="card">
        {/* Week Header */}
        <div className="grid grid-cols-7 gap-px bg-gray-200 dark:bg-gray-700 rounded-t-lg overflow-hidden">
          {weekDays.map((day) => (
            <div
              key={day}
              className="bg-gray-50 dark:bg-gray-800 py-3 text-center text-sm font-medium text-gray-900 dark:text-white"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-px bg-gray-200 dark:bg-gray-700">
          {calendarDays.map((day, index) => {
            const daySchedules = getScheduledWorkouts(day)
            const isSelected = isSameDay(day, selectedDate)
            const isToday = isSameDay(day, new Date())

            return (
              <div
                key={index}
                className={cn(
                  'bg-white dark:bg-gray-900 min-h-[120px] p-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors',
                  isSelected && 'ring-2 ring-primary-500 ring-inset',
                  isToday && 'bg-blue-50 dark:bg-blue-900'
                )}
                onClick={() => setSelectedDate(day)}
              >
                <div className={cn(
                  'text-sm font-medium mb-2',
                  isSameDay(day, new Date()) ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
                )}>
                  {format(day, 'd')}
                </div>

                {/* Scheduled Workouts */}
                <div className="space-y-1">
                  {daySchedules.slice(0, 2).map((schedule) => (
                    <div
                      key={schedule.id}
                      className={cn(
                        'text-xs p-1 rounded text-center truncate',
                        schedule.completed
                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                          : 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200'
                      )}
                    >
                      {schedule.workout.name}
                    </div>
                  ))}
                  {daySchedules.length > 2 && (
                    <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                      +{daySchedules.length - 2} more
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Selected Date Details */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {format(selectedDate, 'EEEE, MMMM d, yyyy')}
        </h3>

        {getScheduledWorkouts(selectedDate).length > 0 ? (
          <div className="space-y-3">
            {getScheduledWorkouts(selectedDate).map((schedule) => (
              <div
                key={schedule.id}
                className={cn(
                  'p-4 rounded-lg border',
                  schedule.completed
                    ? 'bg-green-50 dark:bg-green-900 border-green-200 dark:border-green-700'
                    : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {schedule.workout.name}
                  </h4>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {schedule.scheduledTime}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {schedule.workout.description}
                </p>
                {schedule.notes && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                    {schedule.notes}
                  </p>
                )}
                <div className="flex items-center space-x-2 mt-3">
                  <span className={cn(
                    'px-2 py-1 text-xs rounded-full',
                    schedule.completed
                      ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                      : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                  )}>
                    {schedule.completed ? 'Completed' : 'Scheduled'}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {schedule.workout.estimatedDuration} min
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">
              No workouts scheduled for this day
            </p>
            <Button className="mt-4" size="sm">
              Schedule Workout
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

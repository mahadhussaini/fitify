'use client'

import { useState } from 'react'
import { sampleWorkouts } from '@/data/workouts'
import { format, addDays } from 'date-fns'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import {
  CalendarIcon,
  ClockIcon,
  BellIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

export default function QuickSchedule() {
  const [selectedWorkout, setSelectedWorkout] = useState('')
  const [selectedDate, setSelectedDate] = useState(format(addDays(new Date(), 1), 'yyyy-MM-dd'))
  const [selectedTime, setSelectedTime] = useState('07:00')
  const [reminder, setReminder] = useState(true)
  const [notes, setNotes] = useState('')
  const [scheduled, setScheduled] = useState(false)

  const handleSchedule = () => {
    if (!selectedWorkout) {
      alert('Please select a workout')
      return
    }

    // In a real app, this would save to backend
    console.log('Scheduling workout:', {
      workoutId: selectedWorkout,
      date: selectedDate,
      time: selectedTime,
      reminder,
      notes
    })

    setScheduled(true)
    setTimeout(() => setScheduled(false), 3000)
  }

  const quickDateOptions = [
    { label: 'Tomorrow', value: format(addDays(new Date(), 1), 'yyyy-MM-dd') },
    { label: 'Day After', value: format(addDays(new Date(), 2), 'yyyy-MM-dd') },
    { label: 'This Weekend', value: format(addDays(new Date(), 6 - new Date().getDay()), 'yyyy-MM-dd') },
  ]

  if (scheduled) {
    return (
      <div className="text-center py-12">
        <CheckCircleIcon className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Workout Scheduled!
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Your workout has been added to your schedule.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Quick Schedule
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Quickly schedule a workout from your saved routines
        </p>
      </div>

      {/* Workout Selection */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Select Workout
        </h3>
        <div className="space-y-3">
          {sampleWorkouts.map((workout) => (
            <div
              key={workout.id}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedWorkout === workout.id
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
              onClick={() => setSelectedWorkout(workout.id)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {workout.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {workout.exercises.length} exercises • {workout.estimatedDuration} min
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    workout.difficulty === 'beginner'
                      ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                      : workout.difficulty === 'intermediate'
                        ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                        : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                  }`}>
                    {workout.difficulty}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Details */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Schedule Details
        </h3>

        {/* Quick Date Options */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Quick Dates
          </label>
          <div className="flex flex-wrap gap-2">
            {quickDateOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedDate(option.value)}
                className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                  selectedDate === option.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Date
            </label>
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              leftIcon={<CalendarIcon className="w-4 h-4" />}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Time
            </label>
            <Input
              type="time"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              leftIcon={<ClockIcon className="w-4 h-4" />}
            />
          </div>
        </div>

        <div className="space-y-4">
          {/* Reminder Toggle */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setReminder(!reminder)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                reminder ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  reminder ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <div className="flex items-center space-x-2">
              <BellIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Enable reminder notifications
              </span>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any notes or goals for this workout..."
              rows={3}
              className="input-field resize-none"
            />
          </div>
        </div>
      </div>

      {/* Schedule Button */}
      <div className="flex justify-center">
        <Button
          onClick={handleSchedule}
          disabled={!selectedWorkout}
          className="px-8 py-3"
        >
          Schedule Workout
        </Button>
      </div>

      {/* Preview */}
      {selectedWorkout && (
        <div className="card border-primary-200 dark:border-primary-700">
          <h4 className="font-medium text-gray-900 dark:text-white mb-2">
            Schedule Preview
          </h4>
          <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <p><strong>Workout:</strong> {sampleWorkouts.find(w => w.id === selectedWorkout)?.name}</p>
            <p><strong>Date:</strong> {format(new Date(selectedDate), 'EEEE, MMMM d, yyyy')}</p>
            <p><strong>Time:</strong> {selectedTime}</p>
            <p><strong>Reminders:</strong> {reminder ? 'Enabled' : 'Disabled'}</p>
            {notes && <p><strong>Notes:</strong> {notes}</p>}
          </div>
        </div>
      )}
    </div>
  )
}

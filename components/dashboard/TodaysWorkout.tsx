'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import { PlayIcon, ClockIcon, FireIcon } from '@heroicons/react/24/outline'

export default function TodaysWorkout() {
  // Mock data - in a real app, this would come from your backend
  const todaysWorkout = {
    id: '1',
    name: 'Upper Body Strength',
    description: 'Focus on building strength in your chest, shoulders, and arms',
    duration: 45,
    exercises: 8,
    difficulty: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }

  const [isStarted, setIsStarted] = useState(false)

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Today's Workout
        </h2>
        <span className="px-3 py-1 text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full">
          Recommended
        </span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        {/* Workout Image */}
        <div className="flex-shrink-0">
          <img
            src={todaysWorkout.image}
            alt={todaysWorkout.name}
            className="w-full lg:w-48 h-32 object-cover rounded-lg"
          />
        </div>

        {/* Workout Details */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {todaysWorkout.name}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {todaysWorkout.description}
          </p>

          {/* Workout Stats */}
          <div className="flex items-center space-x-6 mb-4">
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <ClockIcon className="w-4 h-4 mr-1" />
              {todaysWorkout.duration} min
            </div>
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <FireIcon className="w-4 h-4 mr-1" />
              {todaysWorkout.exercises} exercises
            </div>
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
              {todaysWorkout.difficulty}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => window.location.href = `/workout?id=${todaysWorkout.id}`}
              leftIcon={<PlayIcon className="w-4 h-4" />}
              className="flex-1 sm:flex-none"
            >
              Start Workout
            </Button>
            <Button
              variant="secondary"
              className="flex-1 sm:flex-none"
            >
              View Details
            </Button>
          </div>
        </div>
      </div>

      {/* Progress Bar (if workout is started) */}
      {isStarted && (
        <div className="mt-6 p-4 bg-primary-50 dark:bg-primary-900 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-primary-800 dark:text-primary-200">
              Workout in progress...
            </span>
            <span className="text-sm text-primary-600 dark:text-primary-400">
              25% complete
            </span>
          </div>
          <div className="w-full bg-primary-200 dark:bg-primary-700 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: '25%' }}
            ></div>
          </div>
        </div>
      )}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Exercise } from '@/types'
import { formatDuration } from '@/lib/utils'
import { difficultyLevels } from '@/data/exercises'
import Button from '@/components/ui/Button'
import {
  PlayIcon,
  ClockIcon,
  UserGroupIcon,
  CogIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'
import { PlayCircleIcon } from '@heroicons/react/24/solid'

interface ExerciseCardProps {
  exercise: Exercise
}

export default function ExerciseCard({ exercise }: ExerciseCardProps) {
  const [showDetails, setShowDetails] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  const difficulty = difficultyLevels.find(d => d.id === exercise.difficulty)

  const getVideoId = (url: string) => {
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})/)
    return match ? match[1] : null
  }

  return (
    <div className="card group hover:shadow-lg transition-all duration-300">
      {/* Exercise Image */}
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={exercise.imageUrl}
          alt={exercise.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300" />

        {/* Overlay Actions */}
        <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {exercise.videoUrl && (
            <button
              onClick={() => setShowVideo(true)}
              className="p-2 bg-white bg-opacity-90 rounded-full text-gray-900 hover:bg-white transition-colors"
            >
              <PlayCircleIcon className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="p-2 bg-white bg-opacity-90 rounded-full text-gray-900 hover:bg-white transition-colors"
          >
            <CogIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Difficulty Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${difficulty?.color}`}>
            {difficulty?.name}
          </span>
        </div>
      </div>

      {/* Exercise Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {exercise.name}
          </h3>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {exercise.description}
        </p>

        {/* Exercise Stats */}
        <div className="flex items-center space-x-4 mb-4">
          {exercise.duration && (
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <ClockIcon className="w-4 h-4 mr-1" />
              {formatDuration(exercise.duration)}
            </div>
          )}
          {exercise.reps && exercise.sets && (
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <UserGroupIcon className="w-4 h-4 mr-1" />
              {exercise.sets}×{exercise.reps}
            </div>
          )}
        </div>

        {/* Muscle Groups */}
        <div className="flex flex-wrap gap-1 mb-4">
          {exercise.muscleGroups.slice(0, 3).map((muscle) => (
            <span
              key={muscle}
              className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
            >
              {muscle}
            </span>
          ))}
          {exercise.muscleGroups.length > 3 && (
            <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full">
              +{exercise.muscleGroups.length - 3}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            size="sm"
            className="flex-1"
            leftIcon={<PlayIcon className="w-4 h-4" />}
          >
            Start Exercise
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowDetails(!showDetails)}
          >
            Details
          </Button>
        </div>
      </div>

      {/* Expanded Details */}
      {showDetails && (
        <div className="px-6 pb-6 border-t border-gray-200 dark:border-gray-700">
          <div className="space-y-4">
            {/* Instructions */}
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                Instructions
              </h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400">
                {exercise.instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
            </div>

            {/* Equipment */}
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                Equipment
              </h4>
              <div className="flex flex-wrap gap-1">
                {exercise.equipment.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full"
                  >
                    {item.replace('-', ' ')}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Modal */}
      {showVideo && exercise.videoUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75">
          <div className="relative w-full max-w-4xl bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {exercise.name} - Tutorial
              </h3>
              <button
                onClick={() => setShowVideo(false)}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${getVideoId(exercise.videoUrl)}`}
                className="w-full h-full"
                allowFullScreen
                title={`${exercise.name} tutorial`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

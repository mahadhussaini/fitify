'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Workout, WorkoutExercise } from '@/types'
import { formatDuration } from '@/lib/utils'
import Button from '@/components/ui/Button'
import {
  PlayIcon,
  PauseIcon,
  BackwardIcon,
  ForwardIcon,
  CheckCircleIcon,
  ClockIcon,
  FireIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'
import { CheckCircleIcon as CheckCircleIconSolid } from '@heroicons/react/24/solid'

interface WorkoutTimerProps {
  workout: Workout
}

interface CompletedSet {
  reps?: number
  weight?: number
  duration?: number
  completed: boolean
  actualReps?: number
  actualWeight?: number
  notes?: string
}

export default function WorkoutTimer({ workout }: WorkoutTimerProps) {
  const router = useRouter()
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [currentSetIndex, setCurrentSetIndex] = useState(0)
  const [isResting, setIsResting] = useState(false)
  const [workoutStartTime, setWorkoutStartTime] = useState<Date | null>(null)
  const [exerciseStartTime, setExerciseStartTime] = useState<Date | null>(null)
  const [timer, setTimer] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [completedSets, setCompletedSets] = useState<CompletedSet[][]>([])
  const [showCompleteModal, setShowCompleteModal] = useState(false)
  const [sessionNotes, setSessionNotes] = useState('')

  const currentExercise = workout.exercises[currentExerciseIndex]
  const totalExercises = workout.exercises.length
  const progress = ((currentExerciseIndex * 100) / totalExercises) + ((currentSetIndex * 100) / (totalExercises * (currentExercise?.sets || 1)))

  // Initialize completed sets
  useEffect(() => {
    const initialCompletedSets = workout.exercises.map(exercise =>
      Array.from({ length: exercise.sets }, () => ({
        reps: exercise.reps,
        weight: exercise.weight,
        duration: exercise.duration,
        completed: false
      }))
    )
    setCompletedSets(initialCompletedSets)
  }, [workout])

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTimerRunning])

  // Start workout
  const startWorkout = useCallback(() => {
    setWorkoutStartTime(new Date())
    setExerciseStartTime(new Date())
    setIsTimerRunning(true)
  }, [])

  // Complete current set
  const completeSet = useCallback(() => {
    const newCompletedSets = [...completedSets]
    if (!newCompletedSets[currentExerciseIndex]) {
      newCompletedSets[currentExerciseIndex] = []
    }

    newCompletedSets[currentExerciseIndex][currentSetIndex] = {
      ...newCompletedSets[currentExerciseIndex][currentSetIndex],
      completed: true,
      actualReps: newCompletedSets[currentExerciseIndex][currentSetIndex].reps,
      actualWeight: newCompletedSets[currentExerciseIndex][currentSetIndex].weight,
    }

    setCompletedSets(newCompletedSets)

    // Check if exercise is complete
    const exerciseSets = newCompletedSets[currentExerciseIndex]
    const exerciseComplete = exerciseSets.every(set => set.completed)

    if (exerciseComplete) {
      // Move to next exercise or finish workout
      if (currentExerciseIndex < totalExercises - 1) {
        setTimeout(() => {
          nextExercise()
        }, 1000)
      } else {
        // Workout complete
        setIsTimerRunning(false)
        setTimeout(() => {
          setShowCompleteModal(true)
        }, 1000)
      }
    } else {
      // Start rest timer
      setIsResting(true)
      setTimer(currentExercise.restTime)
      setIsTimerRunning(true)
    }
  }, [currentExerciseIndex, currentSetIndex, completedSets, currentExercise, totalExercises])

  // Next exercise
  const nextExercise = useCallback(() => {
    if (currentExerciseIndex < totalExercises - 1) {
      setCurrentExerciseIndex(prev => prev + 1)
      setCurrentSetIndex(0)
      setIsResting(false)
      setTimer(0)
      setExerciseStartTime(new Date())
    }
  }, [currentExerciseIndex, totalExercises])

  // Previous exercise
  const previousExercise = useCallback(() => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1)
      setCurrentSetIndex(0)
      setIsResting(false)
      setTimer(0)
      setExerciseStartTime(new Date())
    }
  }, [currentExerciseIndex])

  // Skip rest
  const skipRest = useCallback(() => {
    setIsResting(false)
    setTimer(0)
    setIsTimerRunning(false)
    setCurrentSetIndex(prev => prev + 1)
  }, [])

  // Update set data
  const updateSetData = (field: 'actualReps' | 'actualWeight' | 'notes', value: any) => {
    const newCompletedSets = [...completedSets]
    newCompletedSets[currentExerciseIndex][currentSetIndex] = {
      ...newCompletedSets[currentExerciseIndex][currentSetIndex],
      [field]: value
    }
    setCompletedSets(newCompletedSets)
  }

  // Finish workout
  const finishWorkout = () => {
    // Save workout session data
    console.log('Workout completed:', {
      workoutId: workout.id,
      duration: timer,
      completedExercises: completedSets,
      notes: sessionNotes
    })

    router.push('/dashboard')
  }

  if (!workoutStartTime) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          {workout.name}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {workout.description}
        </p>

        <div className="card mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Workout Overview
          </h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary-600">{totalExercises}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Exercises</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary-600">{formatDuration(workout.estimatedDuration)}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Duration</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary-600">{workout.difficulty}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Difficulty</div>
            </div>
          </div>
        </div>

        <Button onClick={startWorkout} size="lg" className="px-8 py-4">
          <PlayIcon className="w-6 h-6 mr-2" />
          Start Workout
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {workout.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Exercise {currentExerciseIndex + 1} of {totalExercises}
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-mono font-bold text-primary-600">
            {formatDuration(timer)}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Elapsed Time
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div
            className="bg-primary-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Current Exercise */}
      <div className="card mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {currentExercise.exercise.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {currentExercise.exercise.description}
            </p>
          </div>
          {currentExercise.exercise.imageUrl && (
            <img
              src={currentExercise.exercise.imageUrl}
              alt={currentExercise.exercise.name}
              className="w-20 h-20 object-cover rounded-lg ml-4"
            />
          )}
        </div>

        {/* Exercise Stats */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900 dark:text-white">
              {currentSetIndex + 1}/{currentExercise.sets}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Set</div>
          </div>
          {currentExercise.reps && (
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                {currentExercise.reps}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Reps</div>
            </div>
          )}
          {currentExercise.weight && (
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                {currentExercise.weight}lbs
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Weight</div>
            </div>
          )}
          {currentExercise.restTime > 0 && (
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                {currentExercise.restTime}s
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Rest</div>
            </div>
          )}
        </div>

        {/* Timer/Rest Display */}
        {isResting ? (
          <div className="text-center py-8">
            <div className="text-6xl font-mono font-bold text-orange-500 mb-4">
              {formatDuration(timer)}
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Rest between sets
            </p>
            <Button onClick={skipRest} variant="secondary">
              Skip Rest
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Set Input */}
            <div className="grid grid-cols-2 gap-4">
              {currentExercise.reps && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Actual Reps
                  </label>
                  <input
                    type="number"
                    value={completedSets[currentExerciseIndex]?.[currentSetIndex]?.actualReps || currentExercise.reps}
                    onChange={(e) => updateSetData('actualReps', parseInt(e.target.value))}
                    className="input-field text-center text-lg"
                    min="0"
                  />
                </div>
              )}
              {currentExercise.weight && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Actual Weight (lbs)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={completedSets[currentExerciseIndex]?.[currentSetIndex]?.actualWeight || currentExercise.weight}
                    onChange={(e) => updateSetData('actualWeight', parseFloat(e.target.value))}
                    className="input-field text-center text-lg"
                    min="0"
                  />
                </div>
              )}
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Notes (Optional)
              </label>
              <textarea
                value={completedSets[currentExerciseIndex]?.[currentSetIndex]?.notes || ''}
                onChange={(e) => updateSetData('notes', e.target.value)}
                placeholder="How did this set feel?"
                className="input-field resize-none"
                rows={2}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              {currentExerciseIndex > 0 && (
                <Button onClick={previousExercise} variant="secondary">
                  <BackwardIcon className="w-5 h-5 mr-2" />
                  Previous Exercise
                </Button>
              )}

              <Button onClick={completeSet} size="lg">
                <CheckCircleIcon className="w-5 h-5 mr-2" />
                Complete Set
              </Button>

              {currentExerciseIndex < totalExercises - 1 && (
                <Button onClick={nextExercise} variant="secondary">
                  Skip to Next
                  <ForwardIcon className="w-5 h-5 ml-2" />
                </Button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Exercise Instructions */}
      {!isResting && (
        <div className="card mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Instructions
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
            {currentExercise.exercise.instructions.map((instruction, index) => (
              <li key={index}>{instruction}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Completion Modal */}
      {showCompleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full">
            <div className="p-6 text-center">
              <CheckCircleIconSolid className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Workout Complete!
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Great job! You finished {workout.name} in {formatDuration(timer)}.
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Session Notes (Optional)
                  </label>
                  <textarea
                    value={sessionNotes}
                    onChange={(e) => setSessionNotes(e.target.value)}
                    placeholder="How did the workout go?"
                    className="input-field resize-none"
                    rows={3}
                  />
                </div>
              </div>

              <div className="flex space-x-3">
                <Button onClick={finishWorkout} className="flex-1">
                  Finish & Save
                </Button>
                <Button onClick={() => setShowCompleteModal(false)} variant="secondary">
                  Continue
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

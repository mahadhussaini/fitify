'use client'

import { useState } from 'react'
import { exercises } from '@/data/exercises'
import { Exercise, ExerciseCategory } from '@/types'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import {
  PlusIcon,
  XMarkIcon,
  ClockIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline'

interface WorkoutExercise {
  exerciseId: string
  exercise: Exercise
  sets: number
  reps?: number
  duration?: number
  restTime: number
  notes?: string
}

export default function CreateWorkout() {
  const [workoutName, setWorkoutName] = useState('')
  const [workoutDescription, setWorkoutDescription] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<ExerciseCategory>('strength')
  const [workoutExercises, setWorkoutExercises] = useState<WorkoutExercise[]>([])
  const [showExerciseSelector, setShowExerciseSelector] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredExercises = exercises.filter(exercise =>
    exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    exercise.muscleGroups.some(muscle =>
      muscle.toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  const addExercise = (exercise: Exercise) => {
    const newWorkoutExercise: WorkoutExercise = {
      exerciseId: exercise.id,
      exercise,
      sets: 3,
      reps: exercise.reps || 10,
      duration: exercise.duration,
      restTime: 60
    }
    setWorkoutExercises([...workoutExercises, newWorkoutExercise])
    setShowExerciseSelector(false)
    setSearchTerm('')
  }

  const removeExercise = (index: number) => {
    setWorkoutExercises(workoutExercises.filter((_, i) => i !== index))
  }

  const updateExercise = (index: number, field: keyof WorkoutExercise, value: any) => {
    const updated = [...workoutExercises]
    updated[index] = { ...updated[index], [field]: value }
    setWorkoutExercises(updated)
  }

  const calculateTotalDuration = () => {
    return workoutExercises.reduce((total, ex) => {
      const exerciseTime = ex.duration ? ex.duration * ex.sets : (ex.reps || 0) * ex.sets * 0.5 // rough estimate
      const restTime = ex.restTime * (ex.sets - 1)
      return total + exerciseTime + restTime
    }, 0)
  }

  const handleSave = () => {
    if (!workoutName.trim() || workoutExercises.length === 0) {
      alert('Please provide a workout name and add at least one exercise')
      return
    }

    // In a real app, this would save to backend
    console.log('Saving workout:', {
      name: workoutName,
      description: workoutDescription,
      category: selectedCategory,
      exercises: workoutExercises,
      estimatedDuration: Math.round(calculateTotalDuration())
    })

    alert('Workout saved successfully!')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Create Custom Workout
        </h2>
        <div className="flex space-x-2">
          <Button variant="secondary">
            Save as Draft
          </Button>
          <Button onClick={handleSave}>
            Save Workout
          </Button>
        </div>
      </div>

      {/* Workout Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Workout Name"
          value={workoutName}
          onChange={(e) => setWorkoutName(e.target.value)}
          placeholder="e.g., Upper Body Strength"
          required
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as ExerciseCategory)}
            className="input-field"
          >
            <option value="strength">Strength Training</option>
            <option value="cardio">Cardio</option>
            <option value="yoga">Yoga</option>
            <option value="hiit">HIIT</option>
            <option value="flexibility">Flexibility</option>
            <option value="pilates">Pilates</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Description (Optional)
        </label>
        <textarea
          value={workoutDescription}
          onChange={(e) => setWorkoutDescription(e.target.value)}
          placeholder="Describe your workout..."
          rows={3}
          className="input-field resize-none"
        />
      </div>

      {/* Workout Summary */}
      {workoutExercises.length > 0 && (
        <div className="card">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <ClockIcon className="w-4 h-4 mr-1" />
              ~{Math.round(calculateTotalDuration())} min
            </div>
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <UserGroupIcon className="w-4 h-4 mr-1" />
              {workoutExercises.length} exercises
            </div>
          </div>
        </div>
      )}

      {/* Exercise List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Exercises ({workoutExercises.length})
          </h3>
          <Button
            onClick={() => setShowExerciseSelector(true)}
            leftIcon={<PlusIcon className="w-4 h-4" />}
          >
            Add Exercise
          </Button>
        </div>

        {workoutExercises.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400">
              No exercises added yet. Click "Add Exercise" to get started.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {workoutExercises.map((workoutEx, index) => (
              <div key={index} className="card">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {workoutEx.exercise.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {workoutEx.exercise.muscleGroups.join(', ')}
                    </p>
                  </div>
                  <button
                    onClick={() => removeExercise(index)}
                    className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Sets
                    </label>
                    <input
                      type="number"
                      value={workoutEx.sets}
                      onChange={(e) => updateExercise(index, 'sets', parseInt(e.target.value))}
                      min="1"
                      max="10"
                      className="input-field text-sm"
                    />
                  </div>
                  {workoutEx.exercise.duration ? (
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Duration (sec)
                      </label>
                      <input
                        type="number"
                        value={workoutEx.duration}
                        onChange={(e) => updateExercise(index, 'duration', parseInt(e.target.value))}
                        min="10"
                        className="input-field text-sm"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Reps
                      </label>
                      <input
                        type="number"
                        value={workoutEx.reps}
                        onChange={(e) => updateExercise(index, 'reps', parseInt(e.target.value))}
                        min="1"
                        className="input-field text-sm"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Rest (sec)
                    </label>
                    <input
                      type="number"
                      value={workoutEx.restTime}
                      onChange={(e) => updateExercise(index, 'restTime', parseInt(e.target.value))}
                      min="0"
                      className="input-field text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Notes
                    </label>
                    <input
                      type="text"
                      value={workoutEx.notes || ''}
                      onChange={(e) => updateExercise(index, 'notes', e.target.value)}
                      placeholder="Optional notes"
                      className="input-field text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Exercise Selector Modal */}
      {showExerciseSelector && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Add Exercise
                </h3>
                <button
                  onClick={() => setShowExerciseSelector(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>
              <Input
                placeholder="Search exercises..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="p-6 max-h-96 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredExercises.map((exercise) => (
                  <div
                    key={exercise.id}
                    className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:border-primary-500 dark:hover:border-primary-400 transition-colors"
                    onClick={() => addExercise(exercise)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {exercise.name}
                      </h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        exercise.difficulty === 'beginner'
                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                          : exercise.difficulty === 'intermediate'
                            ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                            : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                      }`}>
                        {exercise.difficulty}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                      {exercise.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {exercise.muscleGroups.slice(0, 3).map((muscle) => (
                        <span
                          key={muscle}
                          className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                        >
                          {muscle}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

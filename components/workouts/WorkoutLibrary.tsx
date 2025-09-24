'use client'

import { useState, useMemo } from 'react'
import { exercises, categories, difficultyLevels, equipmentList } from '@/data/exercises'
import { Exercise, ExerciseCategory, Equipment } from '@/types'
import ExerciseCard from './ExerciseCard'
import CategoryFilter from './CategoryFilter'
import SearchAndFilters from './SearchAndFilters'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

export default function WorkoutLibrary() {
  const [selectedCategory, setSelectedCategory] = useState<ExerciseCategory | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all')
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | 'all'>('all')
  const [sortBy, setSortBy] = useState<'name' | 'difficulty' | 'muscleGroup'>('name')

  const filteredExercises = useMemo(() => {
    let filtered = exercises

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(exercise => exercise.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(exercise =>
        exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exercise.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exercise.muscleGroups.some(muscle =>
          muscle.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    }

    // Filter by difficulty
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(exercise => exercise.difficulty === selectedDifficulty)
    }

    // Filter by equipment
    if (selectedEquipment !== 'all') {
      filtered = filtered.filter(exercise =>
        exercise.equipment.includes(selectedEquipment as Equipment)
      )
    }

    // Sort exercises
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'difficulty':
          const difficultyOrder = { beginner: 1, intermediate: 2, advanced: 3 }
          return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]
        case 'muscleGroup':
          return a.muscleGroups[0].localeCompare(b.muscleGroups[0])
        default:
          return a.name.localeCompare(b.name)
      }
    })

    return filtered
  }, [selectedCategory, searchQuery, selectedDifficulty, selectedEquipment, sortBy])

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Search and Filters */}
      <SearchAndFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={setSelectedDifficulty}
        selectedEquipment={selectedEquipment}
        onEquipmentChange={setSelectedEquipment}
        sortBy={sortBy}
        onSortChange={setSortBy}
        difficultyLevels={difficultyLevels}
        equipmentList={equipmentList}
      />

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {filteredExercises.length} exercise{filteredExercises.length !== 1 ? 's' : ''} found
        </div>
        {selectedCategory !== 'all' && (
          <button
            onClick={() => setSelectedCategory('all')}
            className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
          >
            Clear category filter
          </button>
        )}
      </div>

      {/* Exercises Grid */}
      {filteredExercises.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <MagnifyingGlassIcon className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No exercises found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  )
}

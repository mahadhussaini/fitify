'use client'

import { Equipment } from '@/types'
import { MagnifyingGlassIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline'

interface DifficultyLevel {
  id: string
  name: string
  color: string
}

interface EquipmentItem {
  id: Equipment
  name: string
}

interface SearchAndFiltersProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedDifficulty: string
  onDifficultyChange: (difficulty: string) => void
  selectedEquipment: Equipment | 'all'
  onEquipmentChange: (equipment: Equipment | 'all') => void
  sortBy: 'name' | 'difficulty' | 'muscleGroup'
  onSortChange: (sort: 'name' | 'difficulty' | 'muscleGroup') => void
  difficultyLevels: DifficultyLevel[]
  equipmentList: EquipmentItem[]
}

export default function SearchAndFilters({
  searchQuery,
  onSearchChange,
  selectedDifficulty,
  onDifficultyChange,
  selectedEquipment,
  onEquipmentChange,
  sortBy,
  onSortChange,
  difficultyLevels,
  equipmentList
}: SearchAndFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search exercises by name, muscle group, or description..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="input-field pl-10 w-full"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        {/* Difficulty Filter */}
        <div className="flex items-center space-x-2">
          <AdjustmentsHorizontalIcon className="w-5 h-5 text-gray-400" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Difficulty:
          </span>
          <select
            value={selectedDifficulty}
            onChange={(e) => onDifficultyChange(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Levels</option>
            {difficultyLevels.map((level) => (
              <option key={level.id} value={level.id}>
                {level.name}
              </option>
            ))}
          </select>
        </div>

        {/* Equipment Filter */}
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Equipment:
          </span>
          <select
            value={selectedEquipment}
            onChange={(e) => onEquipmentChange(e.target.value as Equipment | 'all')}
            className="input-field w-auto"
          >
            <option value="all">All Equipment</option>
            {equipmentList.map((equipment) => (
              <option key={equipment.id} value={equipment.id}>
                {equipment.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Options */}
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Sort by:
          </span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as 'name' | 'difficulty' | 'muscleGroup')}
            className="input-field w-auto"
          >
            <option value="name">Name</option>
            <option value="difficulty">Difficulty</option>
            <option value="muscleGroup">Muscle Group</option>
          </select>
        </div>
      </div>

      {/* Active Filters Summary */}
      {(searchQuery || selectedDifficulty !== 'all' || selectedEquipment !== 'all') && (
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Active filters:</span>
          <div className="flex flex-wrap gap-2">
            {searchQuery && (
              <span className="px-2 py-1 text-xs bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full">
                Search: "{searchQuery}"
              </span>
            )}
            {selectedDifficulty !== 'all' && (
              <span className="px-2 py-1 text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-full">
                Difficulty: {difficultyLevels.find(d => d.id === selectedDifficulty)?.name}
              </span>
            )}
            {selectedEquipment !== 'all' && (
              <span className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                Equipment: {equipmentList.find(e => e.id === selectedEquipment)?.name}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

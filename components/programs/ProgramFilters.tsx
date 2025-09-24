import { WorkoutProgram } from '@/data/programs'
import {
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline'

interface ProgramFiltersProps {
  categories: { id: string; name: string; icon: string }[]
  difficulties: { id: string; name: string; color: string }[]
  selectedCategory: WorkoutProgram['category'] | 'all'
  selectedDifficulty: WorkoutProgram['difficulty'] | 'all'
  searchTerm: string
  sortBy: 'popular' | 'duration' | 'difficulty' | 'newest'
  onCategoryChange: (category: WorkoutProgram['category'] | 'all') => void
  onDifficultyChange: (difficulty: WorkoutProgram['difficulty'] | 'all') => void
  onSearchChange: (search: string) => void
  onSortChange: (sort: 'popular' | 'duration' | 'difficulty' | 'newest') => void
}

export default function ProgramFilters({
  categories,
  difficulties,
  selectedCategory,
  selectedDifficulty,
  searchTerm,
  sortBy,
  onCategoryChange,
  onDifficultyChange,
  onSearchChange,
  onSortChange
}: ProgramFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search programs..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="input-field pl-10"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center space-x-2">
          <AdjustmentsHorizontalIcon className="w-5 h-5 text-gray-400" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Category:
          </span>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value as WorkoutProgram['category'] | 'all')}
            className="input-field w-auto"
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Difficulty:
          </span>
          <select
            value={selectedDifficulty}
            onChange={(e) => onDifficultyChange(e.target.value as WorkoutProgram['difficulty'] | 'all')}
            className="input-field w-auto"
          >
            <option value="all">All Levels</option>
            {difficulties.map((difficulty) => (
              <option key={difficulty.id} value={difficulty.id}>
                {difficulty.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Sort by:
          </span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as any)}
            className="input-field w-auto"
          >
            <option value="popular">Most Popular</option>
            <option value="duration">Duration</option>
            <option value="difficulty">Difficulty</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {/* Active Filters */}
      {(selectedCategory !== 'all' || selectedDifficulty !== 'all' || searchTerm) && (
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Active filters:</span>
          <div className="flex flex-wrap gap-2">
            {searchTerm && (
              <span className="px-2 py-1 text-xs bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full">
                Search: "{searchTerm}"
              </span>
            )}
            {selectedCategory !== 'all' && (
              <span className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                Category: {categories.find(c => c.id === selectedCategory)?.name}
              </span>
            )}
            {selectedDifficulty !== 'all' && (
              <span className="px-2 py-1 text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-full">
                Difficulty: {difficulties.find(d => d.id === selectedDifficulty)?.name}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

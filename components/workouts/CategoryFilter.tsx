'use client'

import { ExerciseCategory } from '@/types'

interface Category {
  id: ExerciseCategory
  name: string
  description: string
  icon: string
}

interface CategoryFilterProps {
  categories: Category[]
  selectedCategory: ExerciseCategory | 'all'
  onCategoryChange: (category: ExerciseCategory | 'all') => void
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange
}: CategoryFilterProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Categories
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* All Categories */}
        <button
          onClick={() => onCategoryChange('all')}
          className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
            selectedCategory === 'all'
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
          }`}
        >
          <div className="text-2xl mb-2">🏋️‍♀️</div>
          <div className="font-medium text-gray-900 dark:text-white">All</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Exercises</div>
        </button>

        {/* Category Buttons */}
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
              selectedCategory === category.id
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <div className="text-2xl mb-2">{category.icon}</div>
            <div className="font-medium text-gray-900 dark:text-white">
              {category.name}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
              {category.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

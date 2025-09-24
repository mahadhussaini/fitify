'use client'

import { useState } from 'react'
import { workoutPrograms, programCategories, programDifficulties, getFeaturedPrograms, getProgramsByCategory, getProgramsByDifficulty, WorkoutProgram } from '@/data/programs'
import ProgramCard from './ProgramCard'
import ProgramFilters from './ProgramFilters'
import {
  StarIcon,
  FireIcon
} from '@heroicons/react/24/outline'

export default function ProgramsDashboard() {
  const [selectedCategory, setSelectedCategory] = useState<WorkoutProgram['category'] | 'all'>('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState<WorkoutProgram['difficulty'] | 'all'>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'popular' | 'duration' | 'difficulty' | 'newest'>('popular')

  const featuredPrograms = getFeaturedPrograms()
  const popularPrograms = workoutPrograms.filter(p => p.popular).slice(0, 3)

  const filteredPrograms = workoutPrograms.filter(program => {
    const matchesCategory = selectedCategory === 'all' || program.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'all' || program.difficulty === selectedDifficulty
    const matchesSearch = program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.description.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesDifficulty && matchesSearch
  }).sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return (b.popular ? 1 : 0) - (a.popular ? 1 : 0)
      case 'duration':
        return b.duration - a.duration
      case 'difficulty':
        const difficultyOrder = { beginner: 1, intermediate: 2, advanced: 3 }
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]
      case 'newest':
        return 0 // All are static for now
      default:
        return 0
    }
  })

  return (
    <div className="space-y-8">
      {/* Featured Programs */}
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <StarIcon className="w-6 h-6 text-yellow-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Featured Programs
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} featured />
          ))}
        </div>
      </div>

      {/* Popular Programs */}
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <FireIcon className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Popular Programs
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>

      {/* All Programs */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          All Programs
        </h2>

        {/* Filters */}
        <ProgramFilters
          categories={programCategories}
          difficulties={programDifficulties}
          selectedCategory={selectedCategory}
          selectedDifficulty={selectedDifficulty}
          searchTerm={searchTerm}
          sortBy={sortBy}
          onCategoryChange={setSelectedCategory}
          onDifficultyChange={setSelectedDifficulty}
          onSearchChange={setSearchTerm}
          onSortChange={setSortBy}
        />

        {/* Results */}
        {filteredPrograms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {filteredPrograms.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No programs found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>

      {/* Program Categories Overview */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Browse by Category
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {programCategories.map((category) => {
            const categoryPrograms = workoutPrograms.filter(p => p.category === category.id)
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id as any)}
                className={`p-4 rounded-lg border-2 text-center transition-all ${
                  selectedCategory === category.id
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <div className="text-3xl mb-2">{category.icon}</div>
                <div className="font-medium text-gray-900 dark:text-white">
                  {category.name}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {categoryPrograms.length} programs
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Getting Started */}
      <div className="card bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900">
        <div className="text-center">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Ready to Start a Program?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Programs provide structure, progression, and expert guidance to help you achieve your fitness goals faster.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="btn-primary">
              Browse All Programs
            </button>
            <button className="btn-secondary">
              Create Custom Program
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

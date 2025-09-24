'use client'

import { useState } from 'react'
import { goalTemplates } from '@/data/goals'
import { GoalCategory, GoalType } from '@/data/goals'
import GoalTemplateCard from './GoalTemplateCard'
import {
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline'

export default function GoalTemplates() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<GoalCategory | 'all'>('all')
  const [selectedType, setSelectedType] = useState<GoalType | 'all'>('all')

  const categories: { id: GoalCategory | 'all'; name: string }[] = [
    { id: 'all', name: 'All Categories' },
    { id: 'fitness', name: 'Fitness' },
    { id: 'weight', name: 'Weight' },
    { id: 'strength', name: 'Strength' },
    { id: 'nutrition', name: 'Nutrition' },
    { id: 'endurance', name: 'Endurance' },
    { id: 'flexibility', name: 'Flexibility' },
    { id: 'health', name: 'Health' }
  ]

  const types: { id: GoalType | 'all'; name: string }[] = [
    { id: 'all', name: 'All Types' },
    { id: 'weight_loss', name: 'Weight Loss' },
    { id: 'weight_gain', name: 'Weight Gain' },
    { id: 'muscle_gain', name: 'Muscle Gain' },
    { id: 'strength_increase', name: 'Strength Increase' },
    { id: 'endurance_improvement', name: 'Endurance Improvement' },
    { id: 'flexibility_improvement', name: 'Flexibility Improvement' },
    { id: 'workout_frequency', name: 'Workout Frequency' },
    { id: 'calorie_intake', name: 'Calorie Intake' },
    { id: 'protein_intake', name: 'Protein Intake' }
  ]

  const filteredTemplates = goalTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    const matchesType = selectedType === 'all' || template.type === selectedType

    return matchesSearch && matchesCategory && matchesType
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Goal Templates
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Choose from pre-built goal templates to get started quickly
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search */}
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search goal templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <AdjustmentsHorizontalIcon className="w-5 h-5 text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Category:
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as GoalCategory | 'all')}
              className="input-field w-auto"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Type:
            </span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as GoalType | 'all')}
              className="input-field w-auto"
            >
              {types.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      {filteredTemplates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <GoalTemplateCard key={template.id} template={template} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No templates found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}

      {/* Popular Templates Section */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Popular Goal Templates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {goalTemplates.slice(0, 4).map((template) => (
            <div key={template.id} className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="text-3xl">
                {template.category === 'weight' ? '⚖️' :
                 template.category === 'fitness' ? '🏃‍♂️' :
                 template.category === 'nutrition' ? '🥗' :
                 template.category === 'strength' ? '💪' : '🎯'}
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-white">
                  {template.name}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {template.duration} days • {template.milestones.length} milestones
                </p>
              </div>
              <button className="btn-primary text-sm">
                Use Template
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { foodDatabase } from '@/data/nutrition'
import FoodItemCard from './FoodItemCard'
import {
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  PlusIcon
} from '@heroicons/react/24/outline'

export default function FoodDatabase() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'name' | 'calories' | 'protein'>('name')

  const categories = [
    { id: 'all', name: 'All Foods', count: foodDatabase.length },
    { id: 'protein', name: 'Protein Sources', count: foodDatabase.filter(f => f.category === 'protein').length },
    { id: 'vegetable', name: 'Vegetables', count: foodDatabase.filter(f => f.category === 'vegetable').length },
    { id: 'fruit', name: 'Fruits', count: foodDatabase.filter(f => f.category === 'fruit').length },
    { id: 'grain', name: 'Grains & Carbs', count: foodDatabase.filter(f => f.category === 'grain').length },
    { id: 'dairy', name: 'Dairy', count: foodDatabase.filter(f => f.category === 'dairy').length },
    { id: 'fat', name: 'Fats & Oils', count: foodDatabase.filter(f => f.category === 'fat').length },
    { id: 'beverage', name: 'Beverages', count: foodDatabase.filter(f => f.category === 'beverage').length }
  ]

  const filteredFoods = foodDatabase.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         food.brand?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || food.category === selectedCategory
    return matchesSearch && matchesCategory
  }).sort((a, b) => {
    switch (sortBy) {
      case 'calories':
        return a.calories - b.calories
      case 'protein':
        return (b.protein || 0) - (a.protein || 0)
      case 'name':
      default:
        return a.name.localeCompare(b.name)
    }
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Food Database
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Search and browse nutritional information for thousands of foods
          </p>
        </div>
        <button className="btn-primary">
          <PlusIcon className="w-4 h-4 mr-2" />
          Add Custom Food
        </button>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search */}
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search foods..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Sort Options */}
        <div className="flex items-center space-x-4">
          <AdjustmentsHorizontalIcon className="w-5 h-5 text-gray-400" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="input-field w-auto"
          >
            <option value="name">Name</option>
            <option value="calories">Calories</option>
            <option value="protein">Protein</option>
          </select>
        </div>
      </div>

      {/* Results */}
      {filteredFoods.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredFoods.map((food) => (
            <FoodItemCard key={food.id} food={food} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No foods found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}

      {/* Popular Foods */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Popular Foods
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {foodDatabase.slice(0, 8).map((food) => (
            <div key={food.id} className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 transition-colors cursor-pointer">
              <div className="text-2xl mb-2">
                {food.category === 'protein' ? '🥩' :
                 food.category === 'vegetable' ? '🥕' :
                 food.category === 'fruit' ? '🍎' :
                 food.category === 'grain' ? '🌾' :
                 food.category === 'dairy' ? '🥛' :
                 food.category === 'fat' ? '🧈' :
                 '🥤'}
              </div>
              <div className="font-medium text-gray-900 dark:text-white text-sm">
                {food.name}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                {food.calories} cal per {food.servingSize}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

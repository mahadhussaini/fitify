'use client'

import { useState } from 'react'
import { defaultNutritionGoals } from '@/data/nutrition'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import {
  TagIcon,
  PencilIcon,
  CheckIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'

export default function NutritionGoals() {
  const [goals, setGoals] = useState(defaultNutritionGoals)
  const [editing, setEditing] = useState<string | null>(null)
  const [tempValue, setTempValue] = useState('')

  const goalItems = [
    {
      key: 'calories',
      label: 'Daily Calories',
      value: goals.calories,
      unit: 'kcal',
      description: 'Total daily energy intake',
      color: 'text-orange-600'
    },
    {
      key: 'protein',
      label: 'Daily Protein',
      value: goals.protein,
      unit: 'g',
      description: 'Essential for muscle repair and growth',
      color: 'text-red-600'
    },
    {
      key: 'carbs',
      label: 'Daily Carbohydrates',
      value: goals.carbs,
      unit: 'g',
      description: 'Primary energy source for workouts',
      color: 'text-yellow-600'
    },
    {
      key: 'fat',
      label: 'Daily Fat',
      value: goals.fat,
      unit: 'g',
      description: 'Essential for hormone production',
      color: 'text-purple-600'
    },
    {
      key: 'fiber',
      label: 'Daily Fiber',
      value: goals.fiber,
      unit: 'g',
      description: 'Important for digestion and gut health',
      color: 'text-green-600'
    },
    {
      key: 'water',
      label: 'Daily Water',
      value: goals.water,
      unit: 'ml',
      description: 'Essential for hydration and performance',
      color: 'text-blue-600'
    }
  ]

  const handleEdit = (key: string, value: number) => {
    setEditing(key)
    setTempValue(value.toString())
  }

  const handleSave = (key: string) => {
    const newValue = parseFloat(tempValue)
    if (!isNaN(newValue) && newValue > 0) {
      setGoals(prev => ({ ...prev, [key]: newValue }))
    }
    setEditing(null)
    setTempValue('')
  }

  const handleCancel = () => {
    setEditing(null)
    setTempValue('')
  }

  const macronutrientBreakdown = {
    protein: Math.round((goals.protein * 4 / goals.calories) * 100),
    carbs: Math.round((goals.carbs * 4 / goals.calories) * 100),
    fat: Math.round((goals.fat * 9 / goals.calories) * 100)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Nutrition Goals
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Set and track your daily nutritional targets
          </p>
        </div>
        <Button variant="secondary">
          Reset to Default
        </Button>
      </div>

      {/* Macronutrient Breakdown */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Macronutrient Distribution
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-red-50 dark:bg-red-900 rounded-lg">
            <div className="text-2xl font-bold text-red-600">{macronutrientBreakdown.protein}%</div>
            <div className="text-sm text-red-800 dark:text-red-200">Protein</div>
            <div className="text-xs text-red-600 dark:text-red-400">{goals.protein}g</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">{macronutrientBreakdown.carbs}%</div>
            <div className="text-sm text-yellow-800 dark:text-yellow-200">Carbs</div>
            <div className="text-xs text-yellow-600 dark:text-yellow-400">{goals.carbs}g</div>
          </div>
          <div className="text-center p-4 bg-purple-50 dark:bg-purple-900 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{macronutrientBreakdown.fat}%</div>
            <div className="text-sm text-purple-800 dark:text-purple-200">Fat</div>
            <div className="text-xs text-purple-600 dark:text-purple-400">{goals.fat}g</div>
          </div>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
          Based on your {goals.calories} calorie daily target
        </p>
      </div>

      {/* Individual Goals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goalItems.map((goal) => (
          <div key={goal.key} className="card">
            <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <TagIcon className={`w-5 h-5 ${goal.color}`} />
          <span className="font-medium text-gray-900 dark:text-white">
            {goal.label}
          </span>
              </div>
              {editing === goal.key ? (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleSave(goal.key)}
                    className="p-1 text-green-600 hover:text-green-700"
                  >
                    <CheckIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCancel}
                    className="p-1 text-red-600 hover:text-red-700"
                  >
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleEdit(goal.key, goal.value || 0)}
                  className="p-1 text-gray-400 hover:text-gray-600"
                >
                  <PencilIcon className="w-4 h-4" />
                </button>
              )}
            </div>

            {editing === goal.key ? (
              <Input
                type="number"
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                className="mb-2"
              />
            ) : (
              <div className={`text-2xl font-bold mb-1 ${goal.color}`}>
                {goal.value} {goal.unit}
              </div>
            )}

            <p className="text-sm text-gray-600 dark:text-gray-400">
              {goal.description}
            </p>
          </div>
        ))}
      </div>

      {/* Goal Templates */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Goal Templates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 transition-colors text-left">
            <div className="font-medium text-gray-900 dark:text-white mb-1">
              Weight Loss
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              2,000 cal, 150g protein, moderate carbs
            </div>
          </button>

          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 transition-colors text-left">
            <div className="font-medium text-gray-900 dark:text-white mb-1">
              Muscle Gain
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              2,800 cal, 200g protein, high carbs
            </div>
          </button>

          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 transition-colors text-left">
            <div className="font-medium text-gray-900 dark:text-white mb-1">
              Maintenance
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              2,400 cal, balanced macros
            </div>
          </button>
        </div>
      </div>

      {/* Progress Indicators */}
      <div className="card bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900 dark:to-emerald-900">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Today's Progress
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">1,247</div>
            <div className="text-sm text-green-800 dark:text-green-200">Calories</div>
            <div className="text-xs text-green-600 dark:text-green-400">62% of goal</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-red-600">78g</div>
            <div className="text-sm text-red-800 dark:text-red-200">Protein</div>
            <div className="text-xs text-red-600 dark:text-red-400">52% of goal</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">1,850ml</div>
            <div className="text-sm text-blue-800 dark:text-blue-200">Water</div>
            <div className="text-xs text-blue-600 dark:text-blue-400">77% of goal</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-purple-600">15g</div>
            <div className="text-sm text-purple-800 dark:text-purple-200">Fiber</div>
            <div className="text-xs text-purple-600 dark:text-purple-400">75% of goal</div>
          </div>
        </div>
      </div>
    </div>
  )
}

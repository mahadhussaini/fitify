'use client'

import { useState } from 'react'
import { format, addDays, subDays } from 'date-fns'
import { getMealEntriesForDate, getNutritionSummaryForDate, defaultNutritionGoals, sampleMealEntries, MealEntry } from '@/data/nutrition'
import Button from '@/components/ui/Button'
import AddMealModal from './AddMealModal'
import MealCard from './MealCard'
import NutritionProgress from './NutritionProgress'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
  CalendarIcon
} from '@heroicons/react/24/outline'

export default function DailyLog() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showAddMealModal, setShowAddMealModal] = useState(false)
  const [selectedMealType, setSelectedMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast')

  const dateString = format(selectedDate, 'yyyy-MM-dd')
  const mealEntries = getMealEntriesForDate(dateString)
  const nutritionSummary = getNutritionSummaryForDate(dateString)

  const mealTypes = [
    { id: 'breakfast', name: 'Breakfast', icon: '🌅', color: 'bg-yellow-100 dark:bg-yellow-900' },
    { id: 'lunch', name: 'Lunch', icon: '☀️', color: 'bg-orange-100 dark:bg-orange-900' },
    { id: 'dinner', name: 'Dinner', icon: '🌙', color: 'bg-blue-100 dark:bg-blue-900' },
    { id: 'snack', name: 'Snacks', icon: '🍪', color: 'bg-green-100 dark:bg-green-900' }
  ]

  const handleAddMeal = (mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack') => {
    setSelectedMealType(mealType)
    setShowAddMealModal(true)
  }

  const handlePreviousDay = () => {
    setSelectedDate(prev => subDays(prev, 1))
  }

  const handleNextDay = () => {
    setSelectedDate(prev => addDays(prev, 1))
  }

  const handleToday = () => {
    setSelectedDate(new Date())
  }

  return (
    <div className="space-y-6">
      {/* Date Navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button onClick={handlePreviousDay} variant="secondary" size="sm">
            <ChevronLeftIcon className="w-4 h-4" />
          </Button>
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {format(selectedDate, 'EEEE, MMMM d, yyyy')}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {selectedDate.toDateString() === new Date().toDateString() ? 'Today' :
               selectedDate > new Date() ? 'Future' : 'Past'}
            </p>
          </div>
          <Button onClick={handleNextDay} variant="secondary" size="sm">
            <ChevronRightIcon className="w-4 h-4" />
          </Button>
        </div>
        <Button onClick={handleToday} variant="secondary" size="sm">
          <CalendarIcon className="w-4 h-4 mr-2" />
          Today
        </Button>
      </div>

      {/* Nutrition Progress */}
      <NutritionProgress
        summary={nutritionSummary}
        goals={defaultNutritionGoals}
        date={dateString}
      />

      {/* Meals */}
      <div className="space-y-4">
        {mealTypes.map((mealType) => {
          const meals = mealEntries.filter(entry => entry.mealType === mealType.id)

          return (
            <div key={mealType.id} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg ${mealType.color} flex items-center justify-center text-xl`}>
                    {mealType.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {mealType.name}
                    </h3>
                    {meals.length > 0 && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {meals.reduce((total, meal) => total + meal.totalCalories, 0)} calories
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  onClick={() => handleAddMeal(mealType.id as any)}
                  size="sm"
                  leftIcon={<PlusIcon className="w-4 h-4" />}
                >
                  Add Food
                </Button>
              </div>

              {meals.length > 0 ? (
                <div className="space-y-3">
                  {meals.map((meal) => (
                    <MealCard key={meal.id} meal={meal} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No {mealType.name.toLowerCase()} logged yet
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Daily Summary */}
      <div className="card bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Daily Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              {nutritionSummary.totalCalories}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Calories</div>
            <div className="text-xs text-gray-500 dark:text-gray-500">
              {defaultNutritionGoals.calories} goal
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {nutritionSummary.totalProtein}g
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Protein</div>
            <div className="text-xs text-gray-500 dark:text-gray-500">
              {defaultNutritionGoals.protein}g goal
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
              {nutritionSummary.totalCarbs}g
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Carbs</div>
            <div className="text-xs text-gray-500 dark:text-gray-500">
              {defaultNutritionGoals.carbs}g goal
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {nutritionSummary.totalFat}g
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Fat</div>
            <div className="text-xs text-gray-500 dark:text-gray-500">
              {defaultNutritionGoals.fat}g goal
            </div>
          </div>
        </div>
      </div>

      {/* Add Meal Modal */}
      {showAddMealModal && (
        <AddMealModal
          mealType={selectedMealType}
          date={dateString}
          onClose={() => setShowAddMealModal(false)}
        />
      )}
    </div>
  )
}

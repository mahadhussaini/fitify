'use client'

import { useState } from 'react'
import { foodDatabase, FoodItem, MealFood } from '@/data/nutrition'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import {
  XMarkIcon,
  MagnifyingGlassIcon,
  PlusIcon
} from '@heroicons/react/24/outline'

interface AddMealModalProps {
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  date: string
  onClose: () => void
}

export default function AddMealModal({ mealType, date, onClose }: AddMealModalProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFoods, setSelectedFoods] = useState<MealFood[]>([])
  const [showFoodSelector, setShowFoodSelector] = useState(true)

  const filteredFoods = foodDatabase.filter(food =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const addFoodToMeal = (food: FoodItem, quantity: number = 1) => {
    const mealFood: MealFood = {
      foodId: food.id,
      food,
      quantity,
      servingSize: food.servingSize,
      calories: (food.calories / food.servingSize) * food.servingSize * quantity,
      protein: (food.protein / food.servingSize) * food.servingSize * quantity,
      carbs: (food.carbs / food.servingSize) * food.servingSize * quantity,
      fat: (food.fat / food.servingSize) * food.servingSize * quantity
    }

    setSelectedFoods(prev => [...prev, mealFood])
  }

  const removeFoodFromMeal = (index: number) => {
    setSelectedFoods(prev => prev.filter((_, i) => i !== index))
  }

  const updateFoodQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) return

    setSelectedFoods(prev => prev.map((food, i) => {
      if (i === index) {
        const servingSize = food.food.servingSize
        return {
          ...food,
          quantity,
          calories: (food.food.calories / servingSize) * servingSize * quantity,
          protein: (food.food.protein / servingSize) * servingSize * quantity,
          carbs: (food.food.carbs / servingSize) * servingSize * quantity,
          fat: (food.food.fat / servingSize) * servingSize * quantity
        }
      }
      return food
    }))
  }

  const getTotalNutrition = () => {
    return selectedFoods.reduce(
      (total, food) => ({
        calories: total.calories + food.calories,
        protein: total.protein + food.protein,
        carbs: total.carbs + food.carbs,
        fat: total.fat + food.fat
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    )
  }

  const handleSaveMeal = () => {
    if (selectedFoods.length === 0) return

    const totalNutrition = getTotalNutrition()

    // In a real app, this would save to backend
    console.log('Saving meal:', {
      mealType,
      date,
      foods: selectedFoods,
      totalNutrition
    })

    onClose()
  }

  const totalNutrition = getTotalNutrition()

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white capitalize">
              Add {mealType}
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex h-[600px]">
          {/* Food Selector */}
          {showFoodSelector && (
            <div className="w-1/2 border-r border-gray-200 dark:border-gray-700 p-6 overflow-y-auto">
              <div className="mb-4">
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
              </div>

              <div className="space-y-2">
                {filteredFoods.map((food) => (
                  <div
                    key={food.id}
                    className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 cursor-pointer"
                    onClick={() => addFoodToMeal(food)}
                  >
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {food.name}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {food.calories} cal • {food.protein}g protein
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-500">
                        per {food.servingSize}{food.servingUnit}
                      </div>
                    </div>
                    <PlusIcon className="w-5 h-5 text-primary-600" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Meal Summary */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Meal Summary
              </h3>
              <button
                onClick={() => setShowFoodSelector(!showFoodSelector)}
                className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700"
              >
                {showFoodSelector ? 'Hide' : 'Show'} Food Search
              </button>
            </div>

            {selectedFoods.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <div className="text-4xl mb-4">🍽️</div>
                No foods added yet. Search and add foods from the left panel.
              </div>
            ) : (
              <div className="space-y-4">
                {/* Selected Foods */}
                <div className="space-y-3">
                  {selectedFoods.map((mealFood, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 dark:text-white">
                          {mealFood.food.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {mealFood.calories.toFixed(0)} cal • {mealFood.protein.toFixed(1)}g P • {mealFood.carbs.toFixed(1)}g C • {mealFood.fat.toFixed(1)}g F
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          min="0.1"
                          step="0.1"
                          value={mealFood.quantity}
                          onChange={(e) => updateFoodQuantity(index, parseFloat(e.target.value))}
                          className="w-16 input-field text-center text-sm"
                        />
                        <button
                          onClick={() => removeFoodFromMeal(index)}
                          className="p-1 text-red-600 hover:text-red-800"
                        >
                          <XMarkIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Nutrition Summary */}
                <div className="bg-primary-50 dark:bg-primary-900 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Total Nutrition
                  </h4>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-primary-600">
                        {totalNutrition.calories.toFixed(0)}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Calories</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600">
                        {totalNutrition.protein.toFixed(1)}g
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Protein</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-orange-600">
                        {totalNutrition.carbs.toFixed(1)}g
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Carbs</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-purple-600">
                        {totalNutrition.fat.toFixed(1)}g
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Fat</div>
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end pt-4">
                  <Button onClick={handleSaveMeal}>
                    Save Meal
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

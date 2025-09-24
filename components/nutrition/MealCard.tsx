import { MealEntry } from '@/data/nutrition'
import { format } from 'date-fns'
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline'

interface MealCardProps {
  meal: MealEntry
}

export default function MealCard({ meal }: MealCardProps) {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-medium text-gray-900 dark:text-white capitalize">
            {meal.mealType}
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {format(new Date(meal.createdAt), 'h:mm a')}
          </p>
        </div>
        <div className="flex space-x-2">
          <button className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <PencilIcon className="w-4 h-4" />
          </button>
          <button className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400">
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Food Items */}
      <div className="space-y-2 mb-3">
        {meal.foods.map((foodItem, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <div className="flex-1">
              <span className="text-gray-900 dark:text-white">
                {foodItem.quantity}x {foodItem.food.name}
              </span>
              <span className="text-gray-600 dark:text-gray-400 ml-2">
                ({foodItem.servingSize * foodItem.quantity}{foodItem.food.servingUnit})
              </span>
            </div>
            <span className="text-gray-600 dark:text-gray-400 font-medium">
              {foodItem.calories} cal
            </span>
          </div>
        ))}
      </div>

      {/* Nutrition Summary */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex space-x-4 text-sm">
          <span className="text-green-600 dark:text-green-400">
            P: {meal.totalProtein.toFixed(1)}g
          </span>
          <span className="text-orange-600 dark:text-orange-400">
            C: {meal.totalCarbs.toFixed(1)}g
          </span>
          <span className="text-purple-600 dark:text-purple-400">
            F: {meal.totalFat.toFixed(1)}g
          </span>
        </div>
        <div className="text-lg font-semibold text-gray-900 dark:text-white">
          {meal.totalCalories} cal
        </div>
      </div>

      {meal.notes && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 italic">
          "{meal.notes}"
        </p>
      )}
    </div>
  )
}

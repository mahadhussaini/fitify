import { FoodItem } from '@/data/nutrition'
import Button from '@/components/ui/Button'
import {
  PlusIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline'

interface FoodItemCardProps {
  food: FoodItem
}

export default function FoodItemCard({ food }: FoodItemCardProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'protein':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'vegetables':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'fruits':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'grains':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'dairy':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'fats':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'beverages':
        return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'protein':
        return '🥩'
      case 'vegetables':
        return '🥕'
      case 'fruits':
        return '🍎'
      case 'grains':
        return '🌾'
      case 'dairy':
        return '🥛'
      case 'fats':
        return '🧈'
      case 'beverages':
        return '🥤'
      default:
        return '🍽️'
    }
  }

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{getCategoryIcon(food.category)}</div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {food.name}
            </h3>
            {food.brand && (
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {food.brand}
              </p>
            )}
          </div>
        </div>
        <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(food.category)}`}>
          {food.category}
        </span>
      </div>

      {/* Nutritional Info */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="text-lg font-bold text-orange-600">{food.calories}</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Calories</div>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="text-lg font-bold text-red-600">{food.protein || 0}g</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Protein</div>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="text-lg font-bold text-yellow-600">{food.carbs || 0}g</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Carbs</div>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="text-lg font-bold text-purple-600">{food.fat || 0}g</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Fat</div>
        </div>
      </div>

      {/* Serving Size */}
      <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <InformationCircleIcon className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
              Serving Size
            </span>
          </div>
          <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
            {food.servingSize}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <Button className="flex-1">
          <PlusIcon className="w-4 h-4 mr-2" />
          Add to Meal
        </Button>
        <Button variant="secondary" className="flex-1">
          View Details
        </Button>
      </div>

      {/* Additional Info */}
      {(food.fiber || food.sugar) && (
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
            {food.fiber && <div>Fiber: {food.fiber}g</div>}
            {food.sugar && <div>Sugar: {food.sugar}g</div>}
          </div>
        </div>
      )}
    </div>
  )
}

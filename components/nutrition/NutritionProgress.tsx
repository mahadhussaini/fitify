import { NutritionGoals } from '@/data/nutrition'

interface NutritionProgressProps {
  summary: {
    totalCalories: number
    totalProtein: number
    totalCarbs: number
    totalFat: number
    mealsCount: number
  }
  goals: NutritionGoals
  date: string
}

export default function NutritionProgress({ summary, goals, date }: NutritionProgressProps) {
  const getProgressPercentage = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100)
  }

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-green-500'
    if (percentage >= 70) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const nutrients = [
    {
      name: 'Calories',
      current: summary.totalCalories,
      goal: goals.calories,
      unit: 'kcal',
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      name: 'Protein',
      current: summary.totalProtein,
      goal: goals.protein,
      unit: 'g',
      color: 'text-green-600 dark:text-green-400'
    },
    {
      name: 'Carbs',
      current: summary.totalCarbs,
      goal: goals.carbs,
      unit: 'g',
      color: 'text-orange-600 dark:text-orange-400'
    },
    {
      name: 'Fat',
      current: summary.totalFat,
      goal: goals.fat,
      unit: 'g',
      color: 'text-purple-600 dark:text-purple-400'
    }
  ]

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Nutrition Progress
      </h3>

      <div className="space-y-4">
        {nutrients.map((nutrient) => {
          const percentage = getProgressPercentage(nutrient.current, nutrient.goal)
          const progressColor = getProgressColor(percentage)

          return (
            <div key={nutrient.name}>
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {nutrient.name}
                  </span>
                  <span className={`text-sm font-semibold ${nutrient.color}`}>
                    {nutrient.current}/{nutrient.goal} {nutrient.unit}
                  </span>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {percentage.toFixed(0)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-300 ${progressColor}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            Meals logged today
          </span>
          <span className="font-medium text-gray-900 dark:text-white">
            {summary.mealsCount}
          </span>
        </div>
      </div>
    </div>
  )
}

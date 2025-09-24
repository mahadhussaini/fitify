'use client'

import { useState } from 'react'
import { Line, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
} from 'chart.js'
import { sampleNutritionData, getNutritionDataForRange, defaultNutritionGoals } from '@/data/nutrition'
import { format, subDays } from 'date-fns'
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CalendarIcon,
  ScaleIcon
} from '@heroicons/react/24/outline'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
)

export default function NutritionStats() {
  const [timeframe, setTimeframe] = useState<'7d' | '30d'>('7d')

  const endDate = new Date()
  const startDate = timeframe === '7d' ? subDays(endDate, 7) : subDays(endDate, 30)
  const nutritionData = getNutritionDataForRange(
    format(startDate, 'yyyy-MM-dd'),
    format(endDate, 'yyyy-MM-dd')
  )

  // Calculate averages
  const avgCalories = Math.round(
    nutritionData.reduce((sum, day) => sum + day.totalCalories, 0) / nutritionData.length
  )
  const avgProtein = Math.round(
    nutritionData.reduce((sum, day) => sum + day.totalProtein, 0) / nutritionData.length
  )
  const avgCarbs = Math.round(
    nutritionData.reduce((sum, day) => sum + day.totalCarbs, 0) / nutritionData.length
  )
  const avgFat = Math.round(
    nutritionData.reduce((sum, day) => sum + day.totalFat, 0) / nutritionData.length
  )

  // Macronutrient distribution chart
  const macroData = {
    labels: ['Protein', 'Carbohydrates', 'Fat'],
    datasets: [
      {
        data: [avgProtein * 4, avgCarbs * 4, avgFat * 9], // Convert to calories
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(147, 51, 234, 0.8)'
        ],
        borderColor: [
          'rgba(239, 68, 68, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(147, 51, 234, 1)'
        ],
        borderWidth: 2
      }
    ]
  }

  // Calorie trends chart
  const calorieData = {
    labels: nutritionData.map(day => format(new Date(day.date), 'MMM d')),
    datasets: [
      {
        label: 'Calories Consumed',
        data: nutritionData.map(day => day.totalCalories),
        borderColor: 'rgb(245, 158, 11)',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(245, 158, 11)',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      {
        label: 'Calorie Goal',
        data: nutritionData.map(() => defaultNutritionGoals.calories),
        borderColor: 'rgb(34, 197, 94)',
        borderDash: [5, 5],
        fill: false,
        pointRadius: 0,
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.8)',
        titleColor: 'white',
        bodyColor: 'white'
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
      },
      y: {
        grid: {
          color: 'rgba(107, 114, 128, 0.1)',
        },
        border: {
          display: false,
        },
        ticks: {
          callback: (value: any) => `${value} cal`
        }
      }
    }
  }

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true
        }
      }
    }
  }

  // Goal achievement rates
  const calorieGoalDays = nutritionData.filter(day => day.totalCalories >= defaultNutritionGoals.calories).length
  const proteinGoalDays = nutritionData.filter(day => day.totalProtein >= defaultNutritionGoals.protein).length
  const waterGoalDays = nutritionData.filter(day => day.totalWater >= (defaultNutritionGoals.water || 2000)).length

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Nutrition Analytics
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Track your nutritional intake and goal achievement
          </p>
        </div>

        <div className="flex space-x-2">
          {['7d', '30d'].map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period as any)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                timeframe === period
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
            {avgCalories}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Avg Calories</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            Target: {defaultNutritionGoals.calories}
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">
            {avgProtein}g
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Avg Protein</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            Target: {defaultNutritionGoals.protein}g
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
            {avgCarbs}g
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Avg Carbs</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            Target: {defaultNutritionGoals.carbs}g
          </div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {avgFat}g
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Avg Fat</div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            Target: {defaultNutritionGoals.fat}g
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Calorie Trends
          </h3>
          <div className="h-80">
            <Line data={calorieData} options={chartOptions} />
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Macronutrient Distribution
          </h3>
          <div className="h-80">
            <Doughnut data={macroData} options={pieOptions} />
          </div>
        </div>
      </div>

      {/* Goal Achievement */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Goal Achievement Rates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center justify-between p-4 bg-orange-50 dark:bg-orange-900 rounded-lg">
            <div>
              <div className="font-medium text-orange-800 dark:text-orange-200">
                Calorie Goal
              </div>
              <div className="text-sm text-orange-600 dark:text-orange-400">
                {calorieGoalDays}/{nutritionData.length} days met
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-orange-600">
                {Math.round((calorieGoalDays / nutritionData.length) * 100)}%
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900 rounded-lg">
            <div>
              <div className="font-medium text-red-800 dark:text-red-200">
                Protein Goal
              </div>
              <div className="text-sm text-red-600 dark:text-red-400">
                {proteinGoalDays}/{nutritionData.length} days met
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-red-600">
                {Math.round((proteinGoalDays / nutritionData.length) * 100)}%
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
            <div>
              <div className="font-medium text-blue-800 dark:text-blue-200">
                Water Goal
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-400">
                {waterGoalDays}/{nutritionData.length} days met
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-blue-600">
                {Math.round((waterGoalDays / nutritionData.length) * 100)}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Nutrition Insights */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Nutrition Insights
        </h3>
        <div className="space-y-3">
          {avgCalories > defaultNutritionGoals.calories + 200 ? (
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
              <ScaleIcon className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <div className="font-medium text-yellow-800 dark:text-yellow-200">
                  Calorie Surplus Detected
                </div>
                <div className="text-sm text-yellow-600 dark:text-yellow-400">
                  You're consuming {avgCalories - defaultNutritionGoals.calories} more calories than your goal on average.
                </div>
              </div>
            </div>
          ) : avgCalories < defaultNutritionGoals.calories - 200 ? (
            <div className="flex items-start space-x-3 p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
              <ScaleIcon className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <div className="font-medium text-blue-800 dark:text-blue-200">
                  Calorie Deficit
                </div>
                <div className="text-sm text-blue-600 dark:text-blue-400">
                  You're in a {defaultNutritionGoals.calories - avgCalories} calorie deficit. Ensure adequate nutrient intake.
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-start space-x-3 p-3 bg-green-50 dark:bg-green-900 rounded-lg">
              <ScaleIcon className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <div className="font-medium text-green-800 dark:text-green-200">
                  Good Calorie Balance
                </div>
                <div className="text-sm text-green-600 dark:text-green-400">
                  Your calorie intake is well-aligned with your goals.
                </div>
              </div>
            </div>
          )}

          {avgProtein < defaultNutritionGoals.protein * 0.8 ? (
            <div className="flex items-start space-x-3 p-3 bg-red-50 dark:bg-red-900 rounded-lg">
              <ArrowTrendingDownIcon className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <div className="font-medium text-red-800 dark:text-red-200">
                  Low Protein Intake
                </div>
                <div className="text-sm text-red-600 dark:text-red-400">
                  Consider increasing protein-rich foods like chicken, fish, eggs, and legumes.
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-start space-x-3 p-3 bg-green-50 dark:bg-green-900 rounded-lg">
              <ArrowTrendingUpIcon className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <div className="font-medium text-green-800 dark:text-green-200">
                  Excellent Protein Intake
                </div>
                <div className="text-sm text-green-600 dark:text-green-400">
                  You're meeting your protein goals. Great job maintaining muscle mass!
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Weekly Summary */}
      <div className="card bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {timeframe === '7d' ? 'Weekly' : 'Monthly'} Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">
              {nutritionData.reduce((sum, day) => sum + day.totalCalories, 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Calories</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">
              {nutritionData.reduce((sum, day) => sum + day.totalProtein, 0)}g
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Protein</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {(nutritionData.reduce((sum, day) => sum + day.totalWater, 0) / 1000).toFixed(1)}L
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Water</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {nutritionData.filter(day => day.totalCalories >= defaultNutritionGoals.calories).length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Goal Days</div>
          </div>
        </div>
      </div>
    </div>
  )
}

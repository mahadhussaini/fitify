export interface FoodItem {
  id: string
  name: string
  brand?: string
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber?: number
  sugar?: number
  sodium?: number
  servingSize: number
  servingUnit: string
  category: 'protein' | 'vegetable' | 'fruit' | 'grain' | 'dairy' | 'fat' | 'beverage' | 'other'
  imageUrl?: string
}

export interface MealEntry {
  id: string
  userId: string
  date: string
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  foods: MealFood[]
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  notes?: string
  createdAt: string
}

export interface MealFood {
  foodId: string
  food: FoodItem
  quantity: number
  servingSize: number
  calories: number
  protein: number
  carbs: number
  fat: number
}

export interface NutritionGoals {
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber?: number
  water?: number
}

export const foodDatabase: FoodItem[] = [
  // Proteins
  {
    id: '1',
    name: 'Chicken Breast',
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    sodium: 74,
    servingSize: 100,
    servingUnit: 'g',
    category: 'protein'
  },
  {
    id: '2',
    name: 'Salmon',
    calories: 206,
    protein: 22,
    carbs: 0,
    fat: 13,
    servingSize: 100,
    servingUnit: 'g',
    category: 'protein'
  },
  {
    id: '3',
    name: 'Greek Yogurt',
    brand: 'Chobani',
    calories: 100,
    protein: 17,
    carbs: 6,
    fat: 0,
    sugar: 4,
    servingSize: 150,
    servingUnit: 'g',
    category: 'dairy'
  },
  {
    id: '4',
    name: 'Eggs',
    calories: 70,
    protein: 6,
    carbs: 1,
    fat: 5,
    servingSize: 50,
    servingUnit: 'g',
    category: 'protein'
  },

  // Vegetables
  {
    id: '5',
    name: 'Broccoli',
    calories: 34,
    protein: 2.8,
    carbs: 7,
    fat: 0.4,
    fiber: 2.6,
    servingSize: 100,
    servingUnit: 'g',
    category: 'vegetable'
  },
  {
    id: '6',
    name: 'Sweet Potato',
    calories: 86,
    protein: 1.6,
    carbs: 20,
    fat: 0.1,
    fiber: 3.8,
    servingSize: 100,
    servingUnit: 'g',
    category: 'vegetable'
  },
  {
    id: '7',
    name: 'Spinach',
    calories: 23,
    protein: 2.9,
    carbs: 3.6,
    fat: 0.4,
    fiber: 2.2,
    servingSize: 100,
    servingUnit: 'g',
    category: 'vegetable'
  },

  // Fruits
  {
    id: '8',
    name: 'Banana',
    calories: 89,
    protein: 1.1,
    carbs: 23,
    fat: 0.3,
    fiber: 2.6,
    sugar: 12,
    servingSize: 100,
    servingUnit: 'g',
    category: 'fruit'
  },
  {
    id: '9',
    name: 'Apple',
    calories: 52,
    protein: 0.3,
    carbs: 14,
    fat: 0.2,
    fiber: 2.4,
    sugar: 10,
    servingSize: 100,
    servingUnit: 'g',
    category: 'fruit'
  },

  // Grains
  {
    id: '10',
    name: 'Brown Rice',
    calories: 111,
    protein: 2.6,
    carbs: 23,
    fat: 0.9,
    fiber: 1.8,
    servingSize: 100,
    servingUnit: 'g',
    category: 'grain'
  },
  {
    id: '11',
    name: 'Oatmeal',
    calories: 68,
    protein: 2.4,
    carbs: 12,
    fat: 1.4,
    fiber: 1.7,
    servingSize: 40,
    servingUnit: 'g',
    category: 'grain'
  },

  // Fats
  {
    id: '12',
    name: 'Avocado',
    calories: 160,
    protein: 2,
    carbs: 9,
    fat: 15,
    fiber: 7,
    servingSize: 100,
    servingUnit: 'g',
    category: 'fat'
  },
  {
    id: '13',
    name: 'Almonds',
    calories: 576,
    protein: 21,
    carbs: 22,
    fat: 49,
    fiber: 12,
    servingSize: 100,
    servingUnit: 'g',
    category: 'fat'
  }
]

export const sampleMealEntries: MealEntry[] = [
  {
    id: '1',
    userId: '1',
    date: '2024-01-15',
    mealType: 'breakfast',
    foods: [
      {
        foodId: '11',
        food: foodDatabase.find(f => f.id === '11')!,
        quantity: 1,
        servingSize: 40,
        calories: 68,
        protein: 2.4,
        carbs: 12,
        fat: 1.4
      },
      {
        foodId: '3',
        food: foodDatabase.find(f => f.id === '3')!,
        quantity: 1,
        servingSize: 150,
        calories: 100,
        protein: 17,
        carbs: 6,
        fat: 0
      }
    ],
    totalCalories: 168,
    totalProtein: 19.4,
    totalCarbs: 18,
    totalFat: 1.4,
    notes: 'Quick breakfast before workout',
    createdAt: '2024-01-15T07:30:00Z'
  },
  {
    id: '2',
    userId: '1',
    date: '2024-01-15',
    mealType: 'lunch',
    foods: [
      {
        foodId: '1',
        food: foodDatabase.find(f => f.id === '1')!,
        quantity: 1,
        servingSize: 150,
        calories: 248,
        protein: 46.5,
        carbs: 0,
        fat: 5.4
      },
      {
        foodId: '5',
        food: foodDatabase.find(f => f.id === '5')!,
        quantity: 1,
        servingSize: 100,
        calories: 34,
        protein: 2.8,
        carbs: 7,
        fat: 0.4
      },
      {
        foodId: '6',
        food: foodDatabase.find(f => f.id === '6')!,
        quantity: 1,
        servingSize: 150,
        calories: 129,
        protein: 2.4,
        carbs: 30,
        fat: 0.15
      }
    ],
    totalCalories: 411,
    totalProtein: 51.7,
    totalCarbs: 37,
    totalFat: 5.95,
    notes: 'Post-workout recovery meal',
    createdAt: '2024-01-15T12:45:00Z'
  }
]

export const defaultNutritionGoals: NutritionGoals = {
  calories: 2200,
  protein: 150,
  carbs: 250,
  fat: 70,
  fiber: 25,
  water: 2000
}

export const getMealEntriesForDate = (date: string) => {
  return sampleMealEntries.filter(entry => entry.date === date)
}

export const getNutritionSummaryForDate = (date: string) => {
  const entries = getMealEntriesForDate(date)
  return entries.reduce(
    (summary, entry) => ({
      totalCalories: summary.totalCalories + entry.totalCalories,
      totalProtein: summary.totalProtein + entry.totalProtein,
      totalCarbs: summary.totalCarbs + entry.totalCarbs,
      totalFat: summary.totalFat + entry.totalFat,
      mealsCount: summary.mealsCount + 1
    }),
    { totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0, mealsCount: 0 }
  )
}

export const getNutritionProgress = (date: string, goals: NutritionGoals) => {
  const summary = getNutritionSummaryForDate(date)
  return {
    caloriesProgress: (summary.totalCalories / goals.calories) * 100,
    proteinProgress: (summary.totalProtein / goals.protein) * 100,
    carbsProgress: (summary.totalCarbs / goals.carbs) * 100,
    fatProgress: (summary.totalFat / goals.fat) * 100
  }
}

export interface NutritionData {
  date: string
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  totalWater: number
  mealsCount: number
}

export const sampleNutritionData: NutritionData[] = [
  {
    date: '2024-01-15',
    totalCalories: 1850,
    totalProtein: 95,
    totalCarbs: 180,
    totalFat: 65,
    totalWater: 1800,
    mealsCount: 3
  },
  {
    date: '2024-01-14',
    totalCalories: 2100,
    totalProtein: 110,
    totalCarbs: 200,
    totalFat: 75,
    totalWater: 2100,
    mealsCount: 4
  },
  {
    date: '2024-01-13',
    totalCalories: 1950,
    totalProtein: 105,
    totalCarbs: 190,
    totalFat: 70,
    totalWater: 1950,
    mealsCount: 3
  },
  {
    date: '2024-01-12',
    totalCalories: 1750,
    totalProtein: 85,
    totalCarbs: 170,
    totalFat: 60,
    totalWater: 1700,
    mealsCount: 3
  },
  {
    date: '2024-01-11',
    totalCalories: 2200,
    totalProtein: 125,
    totalCarbs: 210,
    totalFat: 80,
    totalWater: 2200,
    mealsCount: 4
  },
  {
    date: '2024-01-10',
    totalCalories: 2000,
    totalProtein: 100,
    totalCarbs: 195,
    totalFat: 72,
    totalWater: 2000,
    mealsCount: 3
  },
  {
    date: '2024-01-09',
    totalCalories: 1900,
    totalProtein: 95,
    totalCarbs: 185,
    totalFat: 68,
    totalWater: 1900,
    mealsCount: 3
  }
]

export const getNutritionDataForRange = (startDate: string, endDate: string) => {
  return sampleNutritionData.filter(data =>
    data.date >= startDate && data.date <= endDate
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

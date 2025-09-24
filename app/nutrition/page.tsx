'use client'

import { useState } from 'react'
import Layout from '@/components/layout/Layout'
import NutritionDashboard from '@/components/nutrition/NutritionDashboard'

export default function NutritionPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Nutrition Tracking
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Track your meals, monitor macronutrients, and achieve your nutrition goals.
          </p>
        </div>

        <NutritionDashboard />
      </div>
    </Layout>
  )
}

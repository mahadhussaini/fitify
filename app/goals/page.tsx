'use client'

import { useState } from 'react'
import Layout from '@/components/layout/Layout'
import GoalsDashboard from '@/components/goals/GoalsDashboard'

export default function GoalsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Goals & Milestones
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Set personal fitness goals, track progress, and celebrate achievements.
          </p>
        </div>

        <GoalsDashboard />
      </div>
    </Layout>
  )
}

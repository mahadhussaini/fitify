'use client'

import { useState } from 'react'
import Layout from '@/components/layout/Layout'
import ProgramsDashboard from '@/components/programs/ProgramsDashboard'

export default function ProgramsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Workout Programs
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Choose from structured workout programs designed by experts to help you achieve your goals.
          </p>
        </div>

        <ProgramsDashboard />
      </div>
    </Layout>
  )
}

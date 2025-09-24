'use client'

import { useState } from 'react'
import Layout from '@/components/layout/Layout'
import HealthDashboard from '@/components/health/HealthDashboard'

export default function HealthPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Health Metrics
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Track your daily health metrics, monitor trends, and get personalized insights.
          </p>
        </div>

        <HealthDashboard />
      </div>
    </Layout>
  )
}

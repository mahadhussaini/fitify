'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import WorkoutTimer from '@/components/workout/WorkoutTimer'
import { sampleWorkouts } from '@/data/workouts'

export default function WorkoutPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const workoutId = searchParams.get('id')

  const workout = workoutId ? sampleWorkouts.find(w => w.id === workoutId) : null

  if (!workout) {
    return (
      <Layout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Workout Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The requested workout could not be found.
          </p>
          <button
            onClick={() => router.push('/workouts')}
            className="btn-primary"
          >
            Browse Workouts
          </button>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <WorkoutTimer workout={workout} />
    </Layout>
  )
}
